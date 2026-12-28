import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {prepare,sourceLog,relayPlan} from './adapter.mjs';
const {id,hexZeroPad,hexlify}=ethers.utils;
const wallets=[0xa11ce,0xb001,0xb002].map(i=>new ethers.Wallet(hexZeroPad(hexlify(i),32)));
const [admin,...keys]=wallets.map(w=>w.address);
const vault=ethers.utils.getAddress('0x'+id('local vault').slice(-40));
const o={routeVersion:1,finality:2000,payloadHash:ethers.constants.HashZero,id:id('id'),application:id('app'),sourceChain:1,source:0,sourceToken:admin,sourceSender:admin,
 sourceTx:id('tx'),logIndex:1,asset:vault,beneficiary:keys[0],gross:100,net:99,fee:1,deadline:7200,
 nonce:id('nonce'),burnAmount:100,maxFee:0,epoch:4,emitter:admin,operator:keys[1],circleNonce:id('circle')};
const p=prepare(o,5042,vault);
const sigs=await Promise.all(wallets.map(w=>w._signTypedData(p.domain,p.types,o)));
const plan=relayPlan(p,admin,keys,2,sigs);
assert.equal(plan.length,4);
assert.equal(ethers.utils.arrayify(plan[0][2][1]).length,195);
assert.deepEqual(relayPlan(p,admin,keys,2,[sigs[0],sigs[2],sigs[1]]),plan);
assert.throws(()=>relayPlan(p,admin,keys,2,[sigs[0],sigs[1],sigs[1]]));
assert.throws(()=>relayPlan(prepare(o,5042002,vault),admin,keys,2,sigs));
const changed=prepare({...o,application:id('other')},5042,vault);
assert.equal(p.operation,changed.operation);
assert.throws(()=>relayPlan(changed,admin,keys,2,sigs));
const receipt={status:1,transactionHash:o.sourceTx,blockHash:id('final'),logs:[{logIndex:1,address:admin}]};
assert.equal(sourceLog(o,receipt,receipt.blockHash,1),receipt.logs[0]);
assert.throws(()=>sourceLog(o,receipt,id('orphan'),1));
assert.throws(()=>sourceLog({...o,logIndex:2},receipt,receipt.blockHash,1));
console.log('PASS offline relay plan, domain binding, quorum and receipt correlation');
