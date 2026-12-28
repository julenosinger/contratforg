"""Read-only Arc check. Only our ephemeral Anvil mines a local Governance creation."""
import json
import os
from pathlib import Path
import subprocess
import re
import tempfile
import time
from urllib.request import Request, urlopen

BLOCK = 38643979


def check(folder, chain=5042):
    assert chain in (5042, 5042002)
    block = BLOCK if chain==5042 else 79756684
    url = "https://rpc.mainnet.arc.io" if chain==5042 else "https://rpc.testnet.arc.io"
    # Let Anvil allocate an ephemeral port. Never attach to an existing node.
    with tempfile.TemporaryDirectory() as tmp:
        log = Path(tmp) / 'anvil.log'
        proc = subprocess.Popen(['anvil', '--port', '0', '--host', '127.0.0.1',
                                 '--fork-url', url,
                                 '--fork-block-number', str(block)],
                                stdout=log.open('wb'))
        try:
            for _ in range(120):
                if proc.poll() is not None:
                    raise RuntimeError('Anvil failed to start')
                match = re.search(rb'Listening on 127\.0\.0\.1:(\d+)', log.read_bytes())
                if match:
                    break
                time.sleep(0.5)
            else:
                raise TimeoutError('Local fork did not start')
            port = int(match[1])

            def rpc(method, params):
                if proc.poll() is not None:
                    raise RuntimeError('Local fork exited')
                data = dict(method=method, params=params, jsonrpc='2.0', id=1)
                req = Request(f'http://127.0.0.1:{port}/', data=json.dumps(data).encode(),
                              headers={'Content-Type': 'application/json'})
                with urlopen(req, timeout=180) as response:
                    return json.load(response)['result']

            assert rpc('eth_chainId', []) == hex(chain)
            assert int(rpc('eth_blockNumber', []), 16) == block

            def create_call(name, arg=''):
                path = folder / (name + str(chain) + ('C' if arg else '') + '.sol')
                raw = subprocess.check_output([os.environ.get('SOLC', 'solc'), '--optimize',
                                               '--combined-json', 'bin,bin-runtime', str(path)])
                contracts = json.loads(raw)['contracts']
                artifact, = [v for key, v in contracts.items() if key.endswith(':' + name)]
                runtime = rpc('eth_call', [{'data': '0x' + artifact['bin'] + arg, 'gas': hex(30000000)}, 'latest'])
                assert runtime == '0x' + artifact['bin-runtime']
                estimate = rpc('eth_estimateGas', [{'data': '0x' + artifact['bin'] + arg, 'gas': hex(30000000)}])
                print(name, len(runtime) // 2 - 1, 'runtime bytes', int(estimate, 16), 'estimated creation gas on local Anvil')
                return runtime, artifact["bin"]

            governance, init = create_call('ElligenttTreasury')
            assert 'anvil' in rpc('web3_clientVersion', []).lower()
            sender = rpc('eth_accounts', [])[0]
            tx = rpc('eth_sendTransaction', [{'from':sender, 'data':'0x'+init, 'gas':hex(30000000)}])
            for _ in range(360):
                receipt = rpc('eth_getTransactionReceipt', [tx])
                if receipt:
                    break
                time.sleep(0.25)
            assert receipt, 'Timed out mining Governance on the local fork'
            assert receipt['status']=='0x1'
            actor = receipt['contractAddress']
            assert rpc('eth_getCode',[actor,'latest'])==governance
            create_call('ElligenttTreasuryVaultV2', actor[2:].zfill(64))
        finally:
            proc.terminate()
            proc.wait(timeout=10)


if __name__ == '__main__':
    check(Path(os.environ["OUT"]), int(os.getenv("ARC_CHAIN", "5042")))
