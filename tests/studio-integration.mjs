// Local Anvil only. The accounts are temporary node-managed addresses. No public signing.
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ethers} from 'ethers';
import {build} from './studio-build.mjs';
import {creation,deployPlan,manifest,importManifest,publicStore,verifyRuntime} from '../contractforge-deploy/studio/deployment.js';
const {all,trusted}=await build();
const net={label:'Local Testnet',chainIdDec:31337,isMainnet:false,explorer:'http://localhost'};
const port=18973;
const node=spawn('anvil',['--host','127.0.0.1','--port',String(port),'--silent','--chain-id','31337'],{stdio:'ignore'});
let id=0;
async function call(method,params=[]){
 const response=await fetch('http://127.0.0.1:'+port,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({method,id:++id,jsonrpc:'2.0',params})});
 const result=await response.json();
 if(result.error)throw Error(result.error.message);
 return result.result;
}
try{
 for(let i=0;i<50;i++){try{await call('eth_chainId');break;}catch{await new Promise(resolve=>setTimeout(resolve,100));}}
 assert.match(await call('web3_clientVersion'),/anvil/i);
 const [wallet,guardian,reporter,verifier,dedicated,observer]=await call('eth_accounts');
 async function mock(decimals){
  const hash=await call('eth_sendTransaction',[{from:wallet,data:creation(all['Mock.sol:Mock'],[decimals])}]);
  return (await call('eth_getTransactionReceipt',[hash])).contractAddress;
 }
 const base=await mock(18),usd=await mock(6);
 const steps=[{alias:'amm',contract:'BalancaAMM.sol:BalancaAMM',args:[base,usd,wallet,guardian,reporter,verifier,'50000000000000000000','5000000000000000000']},
   {alias:'hedge',contract:'HedgeMandate.sol:HedgeMandate',args:['$amm',dedicated,observer]}];
 const memory={getItem(k){return this[k]??null;},setItem(k,v){this[k]=v;}};
 const store=publicStore(memory);
 const rows=new Map();let sends=0,interrupted=true;
 const opts={net,artifacts:all,build:trusted.info,steps,wallet,store,lock:async(k,fn)=>fn(),active:()=>true,
   onRecord:r=>rows.set(r.contractName,r),confirm:async()=>true,
   call:async(m,p)=>{
    if(m==='eth_sendTransaction')sends++;
    if(m==='eth_getTransactionReceipt'&&interrupted){interrupted=false;throw Error('simulated interruption');}
    return call(m,p);
   }};
 await assert.rejects(()=>deployPlan(opts),/simulated interruption/);
 assert.equal(sends,1);
 const refs=await deployPlan(opts);
 assert.equal(sends,2);
 assert.deepEqual(await deployPlan(opts),refs);
 assert.equal(sends,2);
 const data=manifest([...rows.values()]);
 assert.equal((await importManifest(data,net,all,trusted.info,call)).length,2);
 for(const [key,value] of [['runtimeBytecodeHash','0x00'],['abi',[]],['chainId',999],['sourceHash','bad'],['compilerVersion','0.8.24'],['address',wallet],['blockHash','0x00'],['constructorArguments',[]]]){
  const bad=structuredClone(data);bad.contracts[0][key]=value;
  await assert.rejects(()=>importManifest(bad,net,all,trusted.info,call));
 }
 assert.throws(()=>verifyRuntime(all[steps[0].contract],'0x1234'));
 const divergent=(m,p)=>m==='eth_getCode'?Promise.resolve('0x1234'):call(m,p);
 await assert.rejects(()=>importManifest(data,net,all,trusted.info,divergent));
 if(process.env.BALANCA_ROOT){
  const require=createRequire(import.meta.url);
  const reader=require(process.env.BALANCA_ROOT+'/vault/manifest.cjs');
  const pin=JSON.parse(fs.readFileSync(process.env.BALANCA_ROOT+'/vault/forge-build.json'));
  assert.deepEqual(pin,trusted);
  const c={chain:31337,family:'Local',name:'Testnet',env:'testnet',usdc:usd,explorer:net.explorer};
  const b=await call('eth_getBlockByNumber',['latest',false]);
  const block={tag:b.number,height:Number(BigInt(b.number)),hash:b.hash,time:Number(BigInt(b.timestamp))*1000,chain:31337};
  const verified=await reader.verify(data,c,call,pin,block);
  const state=await reader.inspect(verified,block,call);
  assert.equal(state.paused,true);assert.equal(state.base.actual,0n);
  await assert.rejects(()=>reader.prepare(verified,block,true,'100',wallet),/Paused/);
  for(const [k,v] of [['compilerHash','fake'],['abi',[]],['address',wallet],['chainId',999],['runtimeBytecodeHash','0x00'],['network','other'],['transactionHash','0x00']]){
    const bad=structuredClone(data);bad.contracts[0][k]=v;
    await assert.rejects(()=>reader.verify(bad,c,call,pin,block));
  }
  await assert.rejects(()=>reader.verify(data,c,divergent,pin,block));
  console.log('PASS independent Balança manifest reader and live local reserve inspection');
 }
 console.log('PASS local Anvil · interrupted receipt, resumed, repeated plan without sending twice',JSON.stringify({sends,refs,transactions:data.contracts.map(x=>x.transactionHash)}));
}finally{node.kill('SIGTERM');}
