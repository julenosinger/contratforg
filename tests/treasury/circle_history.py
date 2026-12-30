"""Replay public calldata using eth_call only. This is not Vault acceptance."""
import json
import os
from pathlib import Path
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
    start = int.from_bytes(payload[:32], 'big') + 32
    message = payload[start:start+lengths[0]]
    assert int.from_bytes(message[:4], 'big') == 1 and int.from_bytes(message[8:12], 'big') == 26
    nonce = message[12:44]
    lookup = dict(to=TRANSMITTER, data='0xfeb61724' + nonce.hex())
    for block, expected in ((38647566, 0), (38647567, 1)):
        assert int(read('eth_call', [lookup, hex(block)]), 16) == expected
    if 'MESSAGE_OUT' in os.environ:
        Path(os.environ['MESSAGE_OUT']).write_text('0x' + message.hex())
    print('PASS bytes32 nonce before and after', nonce.hex())
    call = {k: tx[k] for k in ['from', 'to', 'gas']}
    call['data'] = tx['input']
    assert int(read('eth_call', [call, hex(38647566)]), 16) == 1
    print('PASS historical transmitter only. No hook for this Vault.')


if __name__ == '__main__':
    main()
