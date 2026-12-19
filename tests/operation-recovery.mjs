import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {operation,journal,reserved} from '../contractforge-deploy/studio/operations.js';
import {canonical,sha} from '../contractforge-deploy/studio/project.js';
globalThis.ethers=ethers;
const storage={getItem(k){return this[k]??null},setItem(k,v){this[k]=v}};
const wallet='0x'+'11'.repeat(20),token='0x'+'22'.repeat(20),id=ethers.utils.id;
const tx={from:wallet,to:token,chainId:'0x3e6',data:'0x1234',value:'0x0'};
const net={chainIdDec:998},lock=async(k,f)=>{assert.equal(k,'cf:wallet:998:'+wallet);return f()};
let sends=0,prepares=0,latest=40,tip=39,safe=39,nonce=10,response='lost',included,receipt,orphan;
const hex=ethers.utils.hexValue;
function block(n){
 return {number:hex(n),timestamp:hex(n*10),hash:id('block'+n+(orphan===n?'!':'')),transactions:included&&Number(included.blockNumber)===n?[included]:[]};
}
function include(h,opts={},ok=true){
 const b=block(++latest);
 included={...tx,hash:h,nonce:hex(nonce++),input:tx.data,blockNumber:b.number,blockHash:b.hash,...opts};
 receipt={from:wallet,to:included.to,transactionHash:h,blockNumber:b.number,blockHash:b.hash,status:ok?'0x1':'0x0'};
}
const call=async(m,[x,y]=[])=>{
 switch(m){
 case 'eth_chainId':return tx.chainId;
 case 'eth_accounts':return [wallet];
 case 'eth_getBlockByNumber':return block(({latest,safe,finalized:tip})[x]??Number(x));
 case 'eth_getTransactionCount':return hex(y==='pending'||Number(y)>=latest?nonce:nonce-1);
 case 'eth_getTransactionByHash':return x===included?.hash?included:null;
 case 'eth_getTransactionReceipt':return x===included?.hash?receipt:null;
 case 'eth_sendTransaction':
  assert.equal(x.nonce,hex(nonce));sends++;
  if(response==='lost')throw Error('Lost reply');
  if(response==='reject')throw Object.assign(Error('Rejected'),{code:4001});
  return response;
 default:throw Error(m);
 }
};
const run=(mode='send',opts={})=>operation({storage,net,tx,op:'Deposit base',mode,call,context:()=>{},lock,
 prepare:()=>{prepares++;return 'Simulated'},approve:()=>true,...opts});
const state=()=>journal(storage,998)[0];
await assert.rejects(run(),/Lost/);
assert.equal(state().status,'Recovery Required');
assert.ok(reserved(storage,998,wallet,10));
assert.match(await run(),/Recovery Required/);
assert.equal(sends,1);
include(id('found'));
assert.match(await run('recover'),/^Included/);
safe=latest;
assert.match(await run(),/^Confirmed/);
orphan=latest;
assert.match(await run(),/^Recovery Required/);
orphan=null;tip=latest;
assert.match(await run(),/^Finalized/);
assert.equal(sends,1);assert.equal(prepares,1);
const first=state().operationId;
response=id('second');
await assert.rejects(run('repeat',{approve:()=>false}),/Cancelled/);
assert.match(await run('repeat'),/^Submitted/);
assert.notEqual(state().operationId,first);assert.equal(state().previous[0].operationId,first);
await assert.rejects(run('recover',{hint:id('found')}),/different attempt/);
assert.equal(sends,2);
include(id('repriced'),{},false);tip=latest;
assert.match(await run('recover'),/^Reverted/);
assert.equal(state().replaced[0],response);
assert.match(await run(),/^Reverted/);assert.equal(sends,2);
response='reject';await assert.rejects(run('repeat'),/Rejected/);
assert.equal(state().status,'Rejected');
response=id('fourth');assert.match(await run(),/^Submitted/);
include(id('cancel'),{to:wallet,input:'0x'});tip=latest;
assert.match(await run('recover',{hint:id('cancel')}),/^Replaced/);
orphan=latest;assert.match(await run('repeat'),/^Recovery Required/);
assert.equal(sends,4);orphan=null;
await assert.rejects(run('repeat',{lock:(_,fn)=>{const s=state();storage.setItem(s.key,JSON.stringify({...s,status:'changed'}));return fn()}}),/changed while waiting/);
assert.equal(sends,4);
const legacy={getItem:storage.getItem,setItem:storage.setItem};
legacy.setItem('cf:wizard-tx:'+await sha(canonical(tx)),JSON.stringify({op:'Deposit base',tx,at:0}));
assert.match(await run('repeat',{storage:legacy}),/Legacy/);
assert.equal(sends,4);
console.log('PASS operation journal · lost hash / reorg / intentional repeats / stale evidence / repricing / rejection / cancellation / lock race / legacy');
