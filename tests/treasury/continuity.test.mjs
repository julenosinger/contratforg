import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {addr} from '../treasury-config.mjs';
import {economicId} from './integration44.mjs';
import {consolidate,journal,snapshot,admission,handover} from './continuity.mjs';
import {buildSettings,preflight} from '../../contractforge-deploy/treasury-t1/preflight.js';
import {genesis} from '../../contractforge-deploy/treasury-t1/identities.js';
const {id,hexZeroPad}=ethers.utils;
const db=new DatabaseSync(':memory:');
const j=journal(db);
const event={origin:1,originApp:id('origin'),issuer:id('issuer'),originalEvent:id('sale'),index:11,leg:0,
  token:addr(19),reference:id('invoice')};
const root=economicId(event);
const terms={application:id('A'),operation:root,module:id('Invoices'),gross:'1000050',rate:'100',
 limit:'500',ceiling:'500',feeVersion:'1',backendState:'unbilled',payer:addr(2),asset:addr(3),destination:5042};
const result=await Promise.allSettled(['vault','backend'].map(async w=>j.reserve(event,terms,w)));
assert.deepEqual(result.map(r=>r.status),['fulfilled','rejected']);
assert.equal(result[0].value.fee,'10000');
assert.equal(j.reserve(event,terms,'vault').submit,false);
for(const change of [{feeVersion:'2'},{application:id('B')},{module:id('service')},{asset:addr(18)},{payer:addr(8)},{destination:137}])
  assert.throws(()=>j.reserve(event,{...terms,...change},'vault'));
assert.throws(()=>j.reserve({...event,reference:id('changed')},terms,'vault'));
assert.throws(()=>j.record(root,'backend','received',1,id('deposit')));
j.record(root,'vault','received',8000,id('deposit'));
assert.throws(()=>j.record(root,'vault','received',2000,id('deposit')));
j.record(root,'vault','refunded',3000,id('refund'));
assert.throws(()=>j.record(root,'vault','withdrawn',5001,id('debit')));
assert.equal(j.record(root,'vault','withdrawn',5000,id('debit')).withdrawn,'5000');
console.log('PASS writer exclusion, idempotence, immutable terms, partial receipt, refund and debit');
const a=id('old'),b=id('successor'),manifest=id('cutover');
j.route(a);j.acquire(root,a);j.stage(b,manifest);
assert.throws(()=>j.acquire(id('2'),a));assert.throws(()=>j.activate(manifest));
j.cancel();j.stage(b,manifest);j.finalize(root,a,id('finalized'));
assert.throws(()=>j.activate(a));j.activate(manifest);
assert.throws(()=>j.acquire(root,b));assert.throws(()=>j.acquire(id('2'),a));j.acquire(id('2'),b);
assert.throws(()=>j.finalize(id('2'),b,id('finalized')));
const migration={chain:1,vault:addr(3),owner:addr(4),next:addr(5),epoch:5,codeHash:a,profile:b};
assert.notEqual(handover(migration),handover({...migration,epoch:6}));
db.close();
console.log('PASS drain, cancellation, manifest, next epoch, retired issuer and cross-version replay');
const row={chain:5042,asset:'0x3600000000000000000000000000000000000000',treasury:3000000000007n,recognized:2000000000000n,
 treasuryMirror:3n,vaultNative:23000000000001n,vault:23,capital:21,locked:2,retained:3,revenue:4,escrow:5,surplus:6,floor:0,pending:12};
const audit=consolidate(row);
assert.equal(audit.available,1n);assert.equal(audit.custody,26n);assert.equal(audit.unclassified,3n);
assert.equal(audit.treasuryDust,7n);assert.equal(audit.vaultDust,1n);
assert.equal(consolidate({...row,chain:1}).custody,row.treasury+23n);
assert.throws(()=>consolidate({...row,treasuryMirror:0}));
assert.throws(()=>consolidate({...row,capital:19}));
console.log('PASS Arc dust, consolidated accounting, zero reserve, deficit and network separation');
let impl=addr(6),mode='implementation';
const storageSlot=name=>BigInt(id('eip1967.proxy.'+name))-1n;
const provider={getNetwork:async()=>({chainId:1}),getBlock:async()=>({hash:a}),getCode:async()=>'0x6000',
 getStorageAt:async(_,k)=>hexZeroPad(BigInt(k)===storageSlot(mode)?mode==='beacon'?addr(10):impl:'0x00',32),
 call:async()=>hexZeroPad(impl,32)};
for(mode of ['implementation','beacon']){
 const dependencies=[{role:'token',kind:mode,address:addr(1)}];
 const spec={provider,chain:1,block:123,dependencies,vault:addr(2),evidence:{reviews:async()=>manifest},
   approved:{report:manifest,manifest:(await snapshot(provider,1,123,dependencies)).fingerprint}};
 assert((await admission(spec)).allowNew);
 impl=impl===addr(6)?addr(7):addr(6);
 assert(!(await admission(spec)).allowNew);
 assert(!(await admission({...spec,chain:137})).allowNew);
 assert(!(await admission({...spec,provider:{}})).allowNew);
}
console.log('PASS shell-preserving implementation change, beacon, identity drift and RPC outage');
const build={chain:1,compiler:'0.8.24',compilerSHA256:'fb59b825b7d57f9de89cd9de2415b12aab1fcc7eb2573fd2bf5c9b969eacf4d9',
 ...buildSettings,initBytes:2,runtimeBytes:24576};
const net={chainIdDec:1,solidityDeploy:true};
let gas=9000000,cap=30000000;
const rpc={send:async(m,p)=>m==='eth_chainId'?1:p[0]==='0x0'?{hash:genesis[1]}:{gasLimit:cap},
 estimateGas:async()=>gas};
const run=(change={},client=rpc,data='0x6000')=>preflight({...build,...change},net,client,addr(5),data);
assert.equal((await run()).gas,String(gas));
for(const change of [{viaIR:true},{optimizerRuns:1},{optimizer:false},{compiler:'0.8.30'},{compilerSHA256:''},
 {evmVersion:'cancun'},{runtimeBytes:24577},{chain:137}])await assert.rejects(run(change));
await assert.rejects(run({},rpc,'0x01'));
await assert.rejects(run({initBytes:49152},rpc,'0x'+'00'.repeat(49184)));
await assert.rejects(run({},{...rpc,send:async m=>m==='eth_chainId'?1:{hash:b}}));
cap=3000000;await assert.rejects(run());
let big=false;
const hyper=()=>preflight({...build,chain:999},{chainIdDec:999,solidityDeploy:true},{...rpc,
 send:async m=>m==='eth_chainId'?999:m==='eth_usingBigBlocks'?big:m==='eth_blockNumber'?1024:{hash:b,gasLimit:cap}},
 addr(3),'0x6000',async()=>({hash:b}));
await assert.rejects(hyper());big=true;
assert.equal((await hyper()).blockBudget,'30000000');
const fallback=await preflight(build,net,{...rpc,send:async(m,p)=>m==='eth_chainId'?1:p[0]==='0x0'?{hash:genesis[1]}:null},
 addr(4),'0x6000',async(_,m)=>m==='eth_chainId'?1:{hash:genesis[1],gasLimit:30000000});
assert.equal(fallback.gas,String(gas));
console.log('PASS preflight, compiler and bytecode constraints, genesis, fallback and both HyperEVM budgets');
