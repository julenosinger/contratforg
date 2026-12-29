import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {prepare,sourceLog,relayPlan} from './adapter.mjs';
const {id,hexZeroPad,hexlify}=ethers.utils;
const wallets=[0xa11ce,0xb001,0xb002].map(i=>new ethers.Wallet(hexZeroPad(hexlify(i),32)));
const [admin,...keys]=wallets.map(w=>w.address);
const vault=ethers.utils.getAddress('0x'+id('local vault').slice(-40));
const o={routeVersion:1,finality:2000,payloadHash:ethers.constants.HashZero,id:id('id'),application:id('app'),sourceChain:1,source:0,sourceToken:admin,sourceSender:admin,
 sourceTx:id('tx'),logIndex:1,asset:vault,beneficiary:keys[0],gross:100,net:99,fee:1,deadline:7200,
 nonce:id('nonce'),burnAmount:100,maxFee:0,epoch:4,emitter:admin,operator:ethers.utils.getAddress('0x'+id('operator').slice(-40)),circleNonce:id('circle')};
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
const roster=keys.concat(Array.from({length:6},(_,n)=>ethers.utils.getAddress('0x'+id('v'+n).slice(-40))));
for(let n=2;n<=8;n++)assert.deepEqual(relayPlan(p,admin,roster.slice(0,n),2,sigs),plan);
for(const bad of [[...roster,vault],[...keys,o.operator],[...keys,admin],[...keys,keys[1]]])
  assert.throws(()=>relayPlan(p,admin,bad,2,sigs));
for(const patch of [{epoch:9},{circleNonce:id('other')},{routeVersion:2},{beneficiary:admin},{fee:2,net:98}])
  assert.throws(()=>relayPlan(prepare({...o,...patch},5042,vault),admin,keys,2,sigs));
const receipt={status:1,transactionHash:o.sourceTx,blockHash:id('final'),logs:[{logIndex:1,address:admin}]};
assert.equal(sourceLog(o,receipt,receipt.blockHash,1),receipt.logs[0]);
assert.throws(()=>sourceLog(o,receipt,id('orphan'),1));
assert.throws(()=>sourceLog({...o,logIndex:2},receipt,receipt.blockHash,1));
console.log('PASS offline relay plan, domain binding, quorum and receipt correlation');
const {planFee}=await import('./adapter.mjs');
const terms={application:o.application,operation:o.id,module:id('Turbo Bridge'),gross:'199',rate:'100',
  limit:'500',ceiling:'500',feeVersion:'2',backendState:'unbilled'};
const quote=planFee(terms);
assert.equal(quote.path,'signed-order');
assert.equal(quote.fee,'1');
assert.equal(quote.net,'198');
const invoice=planFee({...terms,module:id('Invoices'),rate:'200'});
assert.equal(quote.reservation,invoice.reservation);
assert.equal(invoice.path,'bill-and-collect');
assert.equal(invoice.net,'199');
assert.equal(planFee({...terms,gross:'340282366920938463463374607431768211455'}).fee,'3402823669209384634633746074317682114');
for(const bad of [{limit:'2000'},{rate:'501'},{gross:199},{backendState:'collected'},{backendState:'unknown'},{operation:ethers.constants.HashZero}])
  assert.throws(()=>planFee({...terms,...bad}));
console.log('PASS cross-module reservation key, fee bounds, integer precision and duplicate backend checks');
const big=(1n<<256n)-1n;
assert.equal(planFee({...terms,capacity:'unlimited',gross:String(big)}).fee,String(big/100n));
assert.throws(()=>planFee({...terms,gross:big}));
assert.throws(()=>planFee({...terms,capacity:'unlimited',gross:big+1n}));
assert.throws(()=>planFee({...terms,capacity:'unknown'}));
console.log('PASS full-width integer fee bounds and legacy default');
