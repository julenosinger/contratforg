"""Read-only Shanghai smoke check. Only public RPC URLs and static test bytes.
No owner configuration, account, balance query, credential, signature or write.
"""
import concurrent.futures
import json
from pathlib import Path
import subprocess

here = Path(__file__).parent
record = json.loads((here / 't48-results.json').read_text())


def check(network):
    chain = network['id']
    row = next(x for x in record['appRPC'] if x['chain'] == chain)
    url = row.get('alternative', row).get('rpc') or network['rpc']

    def read(method, params):
        body = dict(jsonrpc='2.0', id=1, method=method, params=params)
        result = subprocess.run(['curl', '--proto', '=https', '-fsS', '--max-time', '14',
                                 '-H', 'Content-Type: application/json', '--data',
                                 json.dumps(body), url], capture_output=True)
        if result.returncode:
            raise ValueError('curl ' + str(result.returncode))
        j = json.loads(result.stdout)
        if 'result' not in j:
            raise ValueError('rpc error ' + str(j.get('error', {}).get('code')))
        return j['result']

    status = dict(chain=chain)
    try:
        if int(read('eth_chainId', []), 16) != chain:
            raise ValueError('chain mismatch')
        block = read('eth_getBlockByNumber', ['latest', False])
        status.update(block=int(block['number'], 16), header=block['hash'],
                      blockGas=int(block['gasLimit'], 16))
        # Init code returns one zero byte using PUSH0. This does not deploy anything.
        query = {'data': '0x60015ff3'}
        status['push0'] = read('eth_call', [query, block['number']]) == '0x00'
        status['estimateTiny'] = int(read('eth_estimateGas', [query]), 16)
        if read('eth_getBlockByNumber', [block['number'], False])['hash'] != block['hash']:
            raise ValueError('unstable header')
        status['consistent'] = True
    except (ValueError, KeyError, TypeError) as exc:
        status.update(consistent=False, pending=str(exc)[:100])
    return status


with concurrent.futures.ThreadPoolExecutor(5) as pool:
    checks = pool.map(check, [row for row in record['matrix'] if row['qualification']['compilationReady']])
    for result in checks:
        print(json.dumps(result), flush=True)
