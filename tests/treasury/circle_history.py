"""Replay public calldata using eth_call only. This is not Vault acceptance."""
import json
import subprocess

TX = '0x3aa6048ac448a369af7ce12c7f2548c185f14eeeea7c24c80dfce6b0063eed56'
TRANSMITTER = '0x81d40f21f12a8f0e3252bccb954d722d4c464b64'


def read(method, params):
    if method not in {'eth_getTransactionReceipt', 'eth_getTransactionByHash', 'eth_call', 'eth_chainId'}:
        raise ValueError(method)
    data = json.dumps(dict(id=1, jsonrpc='2.0', method=method, params=params))
    response = subprocess.check_output(['curl', '--max-time', '75', '-fsS', '--retry', '2',
                                        'https://rpc.mainnet.arc.io', '-H',
                                        'Content-Type: application/json', '--data', data])
    return json.loads(response)['result']


def main():
    assert read('eth_chainId', []) == '0x13b2'
    tx = read('eth_getTransactionByHash', [TX])
    receipt = read('eth_getTransactionReceipt', [TX])
    assert tx['hash'] == TX and tx['to'].lower() == TRANSMITTER
    assert receipt['status'] == '0x1' and receipt['blockHash'] == tx['blockHash']
    assert int(tx['blockNumber'], 16) == 38647567
    payload = bytes.fromhex(tx['input'][10:])
    lengths = []
    for pos in (0, 32):
        offset = int.from_bytes(payload[pos:pos+32], 'big')
        lengths.append(int.from_bytes(payload[offset:offset+32], 'big'))
    assert lengths == [376, 130]
    call = {k: tx[k] for k in ['from', 'to', 'gas']}
    call['data'] = tx['input']
    assert int(read('eth_call', [call, hex(38647566)]), 16) == 1
    print('PASS historical transmitter only. No hook for this Vault.')


if __name__ == '__main__':
    main()
