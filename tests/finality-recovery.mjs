import {ethers} from 'ethers';
import assert from 'node:assert/strict';
import {loadApp} from './harness.mjs';
import {deployPlan,followAttempt,finalityReport,publicStore,paidFee} from '../contractforge-deploy/studio/deployment.js';
globalThis.ethers=ethers;
const app=loadApp(),networks=Object.values(JSON.parse(app.ev('JSON.stringify(NETWORKS)')));
assert.equal(networks.length,23);
const block=number=>({number,hash:ethers.utils.id(number),timestamp:number});
for(const net of networks){
 const read=async(m,[x])=>{
  assert.equal(m,'eth_getBlockByNumber');
  if(x==='finalized')throw Error('method unsupported');
  return block(x==='safe'?'0xb':x);
 };
 const result=await finalityReport(read,net,10);
 assert.equal(result.status,'Confirmed');assert.match(result.reason,/finalized unavailable/);
 assert.equal((await finalityReport(read,net,12)).status,'Included');
 assert.equal((await finalityReport(async()=>null,net,1)).status,'Included');
 assert.equal((await finalityReport(async(m,[x])=>block(['safe','finalized'].includes(x)?'0x10':'0x11'),net,10)).status,'Included');
}
app.w.close();
console.log('PASS 23 network policies · delayed, unavailable and conflicting heads (synthetic)');
const artifact={abi:[],id:'A.sol:A',name:'A',deployable:true,evm:{bytecode:{object:'60'},deployedBytecode:{object:'00'}}};
const wallet='0x'+'11'.repeat(20),hash=ethers.utils.id('creation'),net={chainIdDec:99801};
const contractAddress=ethers.utils.getContractAddress({from:wallet,nonce:1});
const memory={getItem(k){return this[k]??null;},setItem(k,v){this[k]=v;}};
const tx={nonce:'0x1',from:wallet,hash,input:'0x60',value:'0x0',to:null,blockNumber:'0xb',blockHash:block('0xb').hash};
const receipt={...tx,status:'0x1',transactionHash:hash,contractAddress,gasUsed:'0x123456789abcdef',effectiveGasPrice:'0x234567890'};
assert.equal(paidFee(receipt),String(0x123456789abcdefn*0x234567890n));
assert.equal(paidFee({}),null);
let sends=0,patch={to:undefined},safe='0xa',finalized='0xa',orphan=false;
const call=async(m,[x]=[])=>{
 switch(m){
  case 'eth_chainId':return '0x185d9';
  case 'eth_accounts':return [wallet];
  case 'eth_estimateGas':return '0x1';
  case 'eth_getCode':case 'eth_call':return '0x00';
  case 'eth_getTransactionCount':return '0x1';
  case 'eth_sendTransaction':sends++;return hash;
  case 'eth_getTransactionByHash':return {...tx,...patch};
  case 'eth_getTransactionReceipt':return receipt;
  case 'eth_getBlockByNumber':return block(({latest:'0xa',safe,finalized})[x]||(orphan&&x==='0xb'?'0xc':x));
  default:throw Error(m);
 }
};
let recorded;
const opts={call,net,wallet,artifacts:{[artifact.id]:artifact},build:{projectId:'test'},store:publicStore(memory),
 active:()=>true,lock:(_,fn)=>fn(),steps:[{alias:'amm',contract:artifact.id,args:[]}],confirm:()=>true,onRecord:r=>{recorded=r;}};
await assert.rejects(deployPlan(opts),/Incomplete RPC/);
const follow=()=>followAttempt({...opts,store:publicStore(memory),call:(m,p)=>{
 assert(!/send|accounts|sign/i.test(m));return call(m,p);
}},opts.store.list()[0]);
for(patch of [{input:'0x'},{nonce:'0x3'},{value:null},{value:'0x1'},{to:wallet,input:'0x'},{hash:ethers.utils.id('other')}]){
 await assert.rejects(follow());assert.equal(recorded,undefined);
}
patch={};assert.equal((await follow()).status,'Included');
safe='0xb';assert.equal((await follow()).status,'Confirmed');
orphan=true;await assert.rejects(follow(),/Noncanonical/);assert.equal(recorded,undefined);
orphan=false;finalized='0xb';assert.equal((await follow()).status,'Finalized');
assert.equal(recorded.address,contractAddress);
await deployPlan(opts);assert.equal(sends,1);
console.log('PASS interrupted create, incomplete and inconsistent RPC, restart, safe, reorg, finality and no resend');
// A missing second creation may reach explicit review. The first must be reused.
let reviewed;
const hedge={...artifact,id:'B.sol:B',name:'B',abi:['constructor(address vault)'],evm:{...artifact.evm,bytecode:{object:'61'}}};
await assert.rejects(deployPlan({...opts,store:publicStore({getItem:()=>null}),known:()=>[recorded],
 artifacts:{...opts.artifacts,[hedge.id]:hedge},steps:[...opts.steps,{alias:'hedge',contract:hedge.id,args:['$amm']}],
 confirm:({args,step})=>{reviewed=step.alias;assert.deepEqual(args,[contractAddress]);return false;}}),/Cancelled/);
assert.equal(reviewed,'hedge');assert.equal(sends,1);
console.log('PASS restored registry skips AMM and reviews only missing mandate');
