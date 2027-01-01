import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ethers} from 'ethers';
import {prepare} from './adapter.mjs';
import {parse,burn,inspect,reserveFee} from './cctp43.mjs';
import {addr,config} from '../treasury-config.mjs';
import {routes,destination} from '../../contractforge-deploy/treasury-t1/routes.js';
const {id,hexConcat,hexZeroPad,hexlify}=ethers.utils;
const b=(n,len=32)=>hexZeroPad(typeof n==='string'?n:hexlify(n),len);
const a=config().assets[0],src=routes(5042).find(r=>r.domain===0),dst=destination(5042);
const vault=addr(30),app=id('app');
const o={id:id('intent'),sourceChain:1,source:0,sourceToken:src.token,sourceSender:addr(31),
  sourceTx:id('tx'),logIndex:1,asset:a.token,beneficiary:addr(32),gross:1000050,fee:10000,net:990050,
  deadline:900,nonce:id('once'),application:app,burnAmount:1000050,maxFee:5,epoch:3,emitter:src.messenger,
  operator:addr(33),circleNonce:id('circle'),routeVersion:1,finality:2000,payloadHash:b(0)};
const prepared=prepare(o,5042,vault);
const route={chain:1,domain:0,destination:5042,type:'USDC',version:1,asset:a.token,token:src.token,
  recipient:dst.messenger,sender:o.emitter,transmitter:dst.transmitter};
const header=[b(1,4),b(0,4),b(26,4),o.circleNonce,b(o.emitter),b(route.recipient),b(vault),b(2000,4),b(2000,4)];
const data=[b(1,4),b(src.token),b(vault),b(o.gross),b(o.sourceSender),b(5),b(2),b(999),o.id];
const message=hexConcat([...header,...data]);
const blockHash=id('final');
const receipt={blockHash,status:1,transactionHash:o.sourceTx,logs:[{logIndex:1,address:o.emitter}]};
const run=patch=>inspect({prepared,receipt,blockHash,chain:1,message,route,block:888n,
  readNonce:async(target,nonce,block)=>target===dst.transmitter&&nonce===o.circleNonce&&block>0n?0:2,...patch});
const result=await run({});
assert.equal(result.received,1000048n);
assert.equal(result.next,'check-binding-and-attestation');
assert.notEqual(result.messageHash,result.nonce);
assert.equal((await run({block:999n})).next,'reattest');
const renewed=await run({block:999n,message:hexConcat([...header,...data.slice(0,7),b(1200),o.id])});
assert.equal(renewed.key,result.key);assert.notEqual(renewed.messageHash,result.messageHash);
assert.equal((await run({readNonce:async()=>1})).next,'reconcile-receipt');
assert.equal((await run({readNonce:async()=>{throw Error('offline');}})).next,'retry-read');
for(const offset of [3,7,11,12,44,76,108,143,147,151,152,184,216,248,280,312,376]){
  const bytes=ethers.utils.arrayify(message);bytes[offset]^=1;
  await assert.rejects(run({message:hexlify(bytes)}));
}
for(const rate of [0,1000,2000]){
  const fast={...o,finality:1000},patch={prepared:prepare(fast,5042,vault),route:{...route,fast:true},
    message:hexConcat([...header.slice(0,7),b(1000,4),b(rate,4),...data])};
  if(rate)assert.equal((await run(patch)).key,result.key);else await assert.rejects(run(patch));
  await assert.rejects(run({...patch,route}));
}
if(process.env.HISTORY){
  const historical=parse(fs.readFileSync(process.env.HISTORY,'utf8'));
  assert.equal(historical.nonce,'0xd5fe6b3f7875d9e052bc2714ac41e9e863c546de9a638c6eb53dba9774cb9e1d');
  assert.equal(burn(historical.body).hook,'0x');
  console.log('PASS historical nonce and missing intent hook');
}
const seen=new Set();
const unique=async k=>{if(seen.has(k))return false;seen.add(k);return true;};
for(const [name,rate] of Object.entries(a.fees)){
  const quote={operation:id('operation '+name),application:app,module:id(name),rate:String(rate),feeVersion:'3',
    gross:'1000050',limit:'500',ceiling:'500',backendState:'unbilled'};
  const results=await Promise.allSettled([reserveFee(quote,unique),reserveFee({...quote,application:id('second'),module:id('Invoices')},unique)]);
  assert.deepEqual(results.map(x=>x.status),['fulfilled','rejected']);
  const fee=1000050n*BigInt(rate)/10000n;
  assert.equal(results[0].value.fee,String(fee));
  if(name==='Turbo Bridge'){assert.equal(fee,10000n);assert.equal((1000050n*100n+5000n)/10000n,10001n);}
  await assert.rejects(reserveFee({...quote,backendState:'billed'},unique));
  assert.equal((await reserveFee({...quote,operation:id('dust '+name),gross:'1'},unique)).fee,'0');
}
console.log('PASS 7 fee services, replay, finality, reattestation and RPC failures');
const service={...o,maxFee:0,payloadHash:ethers.utils.keccak256(hexConcat(data))};
const patch={route:{...route,type:'CCTPx'},prepared:prepare(service,5042,vault)};
assert.equal((await run(patch)).received,BigInt(o.gross));
await assert.rejects(run({...patch,message:hexConcat([...header.slice(0,6),b(0),...header.slice(7),...data])}),/Service payload/);

const {recoverySubject}=await import('./coordinator48.mjs');
const witness48={prepared,evidence:addr(90),epoch:3,message,pin:id('scoped manager'),
 receipt:{...receipt,transactionHash:id('final delivery'),logs:[{logIndex:2,address:o.asset,
 topics:[id('Transfer(address,address,uint256)'),b(0),b(vault)],data:b(1000048)}]},
 index:2,report:id('signed independent report'),expires:1200};
const subject=recoverySubject(witness48);
const {keccak256,_TypedDataEncoder,defaultAbiCoder}=ethers.utils;
assert.equal(subject.digest,keccak256(defaultAbiCoder.encode(
 ['bytes32','address','uint256','bytes32[24]','bytes32','bytes32','bytes32'],
 [_TypedDataEncoder.hashDomain(prepared.domain),witness48.evidence,3,
  prepared.types.Order.map(f=>b(o[f.name])),keccak256(message),witness48.pin,keccak256(subject.prefix)])));
for(const d of [{index:5},{boundNonce:id('other')},{message:hexConcat([...header,...data.slice(0,-1),id('wrong')])},
 {receipt:{...witness48.receipt,logs:[{...witness48.receipt.logs[0],data:b(1000047)}]}}])
 assert.throws(()=>recoverySubject({...witness48,...d}));
console.log('PASS historical receipt coordinates, order words, amount, hook, binding and nonce');
