"""Read-only Arc check. The only write is anvil_setCode on our private subprocess."""
import json
import os
from pathlib import Path
import subprocess
import re
import tempfile
import time
from urllib.request import Request, urlopen

BLOCK = 38643979


def check(folder):
    # Let Anvil allocate an ephemeral port. Never attach to an existing node.
    with tempfile.TemporaryDirectory() as tmp:
        log = Path(tmp) / 'anvil.log'
        proc = subprocess.Popen(['anvil', '--port', '0', '--host', '127.0.0.1', '--no-mining',
                                 '--fork-url', 'https://rpc.mainnet.arc.io',
                                 '--fork-block-number', str(BLOCK)],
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

            assert rpc('eth_chainId', []) == '0x13b2'
            assert int(rpc('eth_blockNumber', []), 16) == BLOCK

            def create_call(name, arg=''):
                path = folder / (name + '5042' + ('C' if arg else '') + '.sol')
                raw = subprocess.check_output([os.environ.get('SOLC', 'solc'), '--optimize',
                                               '--combined-json', 'bin,bin-runtime', str(path)])
                contracts = json.loads(raw)['contracts']
                artifact, = [v for key, v in contracts.items() if key.endswith(':' + name)]
                runtime = rpc('eth_call', [{'data': '0x' + artifact['bin'] + arg, 'gas': hex(30000000)}, 'latest'])
                assert runtime == '0x' + artifact['bin-runtime']
                estimate = rpc('eth_estimateGas', [{'data': '0x' + artifact['bin'] + arg, 'gas': hex(30000000)}])
                print(name, len(runtime) // 2 - 1, 'runtime bytes', int(estimate, 16), 'estimated creation gas on local Anvil')
                return runtime

            governance = create_call('ElligenttTreasury')
            actor = '0x' + 'c0de' * 10
            rpc('anvil_setCode', [actor, governance])
            create_call('ElligenttTreasuryVaultV2', actor[2:].zfill(64))
        finally:
            proc.terminate()
            proc.wait(timeout=10)


if __name__ == '__main__':
    check(Path(os.environ['OUT']))
