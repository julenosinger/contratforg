import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {addr} from '../treasury-config.mjs';
import {economicId,reserveEconomicFee,recoverPlan} from './integration44.mjs';
import {prepare} from './adapter.mjs';
const {id}=ethers.utils;
const db=new DatabaseSync(':memory:');
const event={issuer:id('verified seller'),origin:1,originalEvent:id('origin sale'),index:8,leg:0};
const operation=economicId(event);
const terms={application:id('app'),operation,module:id('Payment Links'),gross:'1000050',rate:'100',
  limit:'500',ceiling:'500',feeVersion:'3',backendState:'unbilled',destination:5042,asset:addr(60),payer:addr(50)};
assert.equal(reserveEconomicFee(db,event,terms).fee,'10000');
for(const change of [{},{module:id('Invoices')},{application:id('alias')},{destination:137},{asset:addr(80)},{feeVersion:'4'}])
  assert.throws(()=>reserveEconomicFee(db,event,{...terms,...change}),/Already reserved/);
for(const change of [{index:9},{leg:1},{origin:137}]){
  const next={...event,...change};
  reserveEconomicFee(db,next,{...terms,operation:economicId(next)});
}
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM fee_claims').get().n,4);
db.close();
const wallets=[0xa11ce,0xb001,0xb002].map(i=>new ethers.Wallet(ethers.utils.hexZeroPad(ethers.utils.hexlify(i),32)));
const [admin,...verifiers]=wallets.map(w=>w.address);
const order={id:operation,sourceChain:1,source:0,sourceToken:addr(9),sourceSender:addr(10),sourceTx:event.originalEvent,
  logIndex:event.index,asset:addr(20),beneficiary:addr(21),gross:123,fee:0,net:123,deadline:7000,nonce:id('41'),
  application:terms.application,burnAmount:123,maxFee:0,epoch:2,emitter:addr(23),operator:ethers.constants.AddressZero,
  circleNonce:id('Circle'),routeVersion:1,finality:2000,payloadHash:ethers.constants.HashZero};
const chainId=5042,vault=addr(40),blockHash=id('finalized');
const p=prepare(order,chainId,vault);
const args={order,chainId,vault,blockHash,sourceChain:1,admin,verifiers,threshold:2,
  receipt:{status:1,blockHash,transactionHash:order.sourceTx,logs:[{logIndex:8,address:order.emitter}]},
  signatures:await Promise.all(wallets.map(w=>w._signTypedData(p.domain,p.types,order))),
  verified:{final:true,operation:p.operation,digest:p.digest,beneficiary:order.beneficiary,token:order.sourceToken,
    payer:order.sourceSender,amount:123}};
assert.deepEqual(recoverPlan(args).map(x=>x[1]),['recoverOrder','bindMessage']);
for(const bad of [{vault:addr(41)},{chainId:5042002},{signatures:args.signatures.slice(1)},
  {verified:{...args.verified,final:false}},{order:{...order,beneficiary:addr(22)}}])
  assert.throws(()=>recoverPlan({...args,...bad}));
console.log('PASS canonical fee reservation, integer floor, 6 duplicate paths, 3 distinct sales, signed recovery and 5 rejects');
