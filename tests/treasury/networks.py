"""Read-only check of the endpoints actually configured in ContractForge."""
import concurrent.futures
import json
import os
from pathlib import Path
import subprocess

here = Path(__file__).parent
inventory = subprocess.check_output(['node', 'universal.mjs'], cwd=here,
                                    env=dict(os.environ, INVENTORY='1'), text=True)


def read(net):
    def rpc(method, params):
        message = dict(jsonrpc='2.0', id=1, method=method, params=params)
        out = subprocess.run(['curl', '--proto', '=https', '-fsS', '--max-time', '14',
                              '-H', 'Content-Type: application/json', '--data', json.dumps(message),
                              net['rpc']], capture_output=True)
        if out.returncode:
            raise ValueError('curl exit ' + str(out.returncode))
        result = json.loads(out.stdout)
        if 'result' not in result:
            raise ValueError('RPC rejected ' + method)
        return result['result']

    r = {'chain': net['chainIdDec']}
    if not net['solidityDeploy']:
        return dict(r, status='GenVM only')
    try:
        r['observed'] = int(rpc('eth_chainId', []), 16)
        if r['observed'] != r['chain']:
            return dict(r, status='Chain mismatch')
        block = rpc('eth_getBlockByNumber', ['latest', False])
        r.update(block=int(block['number'], 16), gasLimit=int(block['gasLimit'], 16))
        return dict(r, status='Read')
    except (TypeError, ValueError, KeyError) as error:
        return dict(r, status='Pending: ' + str(error)[:65])


with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
    for item in pool.map(read, map(json.loads, inventory.splitlines())):
        print(json.dumps(item), flush=True)
