// Local Anvil only. The accounts are temporary node-managed addresses. No public signing.
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ethers} from 'ethers';
import {operation,journal} from '../contractforge-deploy/studio/operations.js';
import {tokens} from '../contractforge-deploy/studio/networks.js';
import {createServer} from 'node:net';
import {build} from './studio-build.mjs';
import {creation,deployPlan,manifest,importManifest,publicStore,verifyRuntime} from '../contractforge-deploy/studio/deployment.js';
const {all,trusted}=await build();
const net={label:'Local Testnet',chainIdDec:31337,isMainnet:false,explorer:'http://localhost'};
const chain=process.argv.includes('--fork-elysium-testnet')?99801:Number(process.argv.find(x=>x.startsWith('--fork-chain='))?.split('=')[1]||0);
const endpoints={
 99801:['https://testnet-rpc.elysium.kinetiq.xyz',37081156],99901:['https://rpc.elysium.kinetiq.xyz',27797114],
 998:['https://rpc.hyperliquid-testnet.xyz/evm',72673130],999:['https://rpc.hyperliquid.xyz/evm',54320613],
 5042:['https://rpc.mainnet.arc.io',37188375],5042002:['https://rpc.testnet.arc.io',78158823]
};
const fork=chain!==0;
assert(!fork||Object.hasOwn(endpoints,chain));
const [rpcURL,sourceBlock]=endpoints[chain]||[];
const probe=createServer();
await new Promise(ok=>probe.listen(0,'127.0.0.1',ok));
const {port}=probe.address();
await new Promise(ok=>probe.close(ok));
const flags=fork?['--fork-url',rpcURL,'--fork-block-number',String(sourceBlock),'--no-storage-caching']:[];
const node=spawn('anvil',['--host','127.0.0.1','--port',String(port),'--silent','--chain-id','31337',...flags],{stdio:['ignore','ignore','inherit']});
let id=0;
async function call(method,params=[]){
 for(let i=0;i<120;i++){
  const result=await localRequest(method,params);
  if(method!=='eth_getTransactionReceipt'||result)return result;
  await new Promise(ok=>setTimeout(ok,100));
 }
 throw Error('Timed out waiting for local receipt');
}
async function localRequest(method,params){
 const response=await fetch('http://127.0.0.1:'+port,{redirect:'error',signal:AbortSignal.timeout(60000),method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({method,id:++id,jsonrpc:'2.0',params})});
 const result=await response.json();
 if(result.error)throw Error(result.error.message);
 return result.result;
}
try{
 for(let i=0;i<450;i++){assert.equal(node.exitCode,null);try{await call('eth_chainId');break;}catch{await new Promise(resolve=>setTimeout(resolve,100));}}
 assert.equal(node.exitCode,null);
 assert.match(await call('web3_clientVersion'),/anvil/i);
 assert.equal(BigInt(await call('eth_chainId')),31337n);
 if(fork)assert.equal(Number(BigInt(await call('eth_blockNumber'))),sourceBlock);
 const [wallet,guardian,reporter,verifier,dedicated,observer]=await call('eth_accounts');
 async function mock(decimals){
  const hash=await call('eth_sendTransaction',[{from:wallet,data:creation(all['Mock.sol:Mock'],[decimals])}]);
  return (await call('eth_getTransactionReceipt',[hash])).contractAddress;
 }
 const eurc=process.argv.includes('--registered')&&tokens[chain]?.eurc;
 const base=tokens[chain]?.wrapped||tokens[chain]?.whype||eurc||await mock(18),usd=fork?tokens[chain].usdc:await mock(6);
 if(fork){
  for(const [to,d] of [[base,eurc?6n:18n],[usd,6n]])assert.equal(BigInt(await call('eth_call',[{to,data:'0x313ce567'},'latest'])),d);
  console.log('PASS isolated fork',chain,'block',sourceBlock,(tokens[chain].wrapped||tokens[chain].whype)?'WHYPE 18':eurc?'EURC 6':'local mock 18','USDC 6, local chain 31337');
 }
 if([998,999].includes(chain)){
  // Anvil inherits the fast block's gas cap. Model the documented slow block locally.
  const fast=BigInt((await call('eth_getBlockByNumber',['latest',false])).gasLimit);
  await call('evm_setBlockGasLimit',['0x1c9c380']);
  await call('evm_mine');
  const slow=BigInt((await call('eth_getBlockByNumber',['latest',false])).gasLimit);
  assert.equal(slow,30000000n);
  console.log('HyperEVM origin gas limit',fast,'local big-block model',slow);
 }
 const steps=[{alias:'amm',contract:'BalancaAMM.sol:BalancaAMM',args:[base,usd,wallet,guardian,reporter,verifier,eurc?'50000000':'50000000000000000000',eurc?'5000000':'5000000000000000000']},
   {alias:'hedge',contract:'HedgeMandate.sol:HedgeMandate',args:['$amm',dedicated,observer]}];
 const memory={getItem(k){return this[k]??null;},setItem(k,v){this[k]=v;}};
 const store=publicStore(memory);
 const rows=new Map();let sends=0,interrupted=true;
 const opts={net,artifacts:all,build:trusted.info,steps,wallet,store,lock:async(k,fn)=>fn(),active:()=>true,
   onRecord:r=>rows.set(r.contractName,r),confirm:async({step,gas})=>{console.log('Estimate',step.alias,gas);return true;},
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
 assert.equal(data.contracts[1].positionMaxAge,300);
 assert.equal(data.contracts[1].protocolRevision,trusted.revision);
 assert.equal(data.contracts[1].version,4);
 const tampered=structuredClone(data);tampered.contracts[1].positionMaxAge=600;
 await assert.rejects(()=>importManifest(tampered,net,all,trusted.info,call));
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
  await assert.rejects(()=>reader.verify(tampered,c,call,pin,block));
  const state=await reader.inspect(verified,block,call);
  assert.equal(state.paused,true);assert.equal(state.base.tracked,0n);
  await assert.rejects(()=>reader.prepare(verified,block,true,'100',wallet),/Paused/);
  for(const [k,v] of [['compilerHash','fake'],['abi',[]],['address',wallet],['chainId',999],['runtimeBytecodeHash','0x00'],['network','other'],['transactionHash','0x00']]){
    const bad=structuredClone(data);bad.contracts[0][k]=v;
    await assert.rejects(()=>reader.verify(bad,c,call,pin,block));
  }
  await assert.rejects(()=>reader.verify(data,c,divergent,pin,block));
  if(!fork){
   // Local tokens only. Exercise the same payload that the read-only panel offers to copy.
   const unit='1000000000000000000',amount='50000000000000000000';
   const token=new ethers.utils.Interface(all['Mock.sol:Mock'].abi);
   const market=verified.BalancaAMM.iface;
   async function send(to,abi,method,args=[],from=wallet){
    const tx=await call('eth_sendTransaction',[{to,from,data:abi.encodeFunctionData(method,args)}]);
    assert.equal(BigInt((await call('eth_getTransactionReceipt',[tx])).status),1n);
   }
   const hedge=verified.HedgeMandate.iface;
   const operator=(await call('eth_accounts'))[6];
   await send(refs.hedge,hedge,'setRisk',[amount,amount,1,amount]);
   await send(refs.hedge,hedge,'configure',[operator,Math.floor(block.time/1000)+3600,amount]);
   await send(refs.amm,market,'bindMandate',[refs.hedge]);
   const readGuard=async name=>hedge.decodeFunctionResult(name,await call('eth_call',[{to:refs.hedge,data:hedge.encodeFunctionData(name)},'latest']))[0];
   assert.equal(await readGuard('marginFresh'),false);
   const pair=await readGuard('marketId');
   const stamp=Number(BigInt((await call('eth_getBlockByNumber',['latest',false])).timestamp));
   const sample=[dedicated,pair,1,0,1000000,stamp-1,ethers.utils.id('local info')];
   await send(refs.hedge,hedge,'attestPosition',[sample],guardian);
   await send(refs.hedge,hedge,'reconcilePosition',[sample[6],[...sample.slice(0,5),stamp,ethers.utils.id('local native')]],observer);
   assert.equal(await readGuard('positionFresh'),true);
   console.log('PASS bound initial absolute position and two independent signers');
   await send(refs.amm,market,'resume');
   await send(base,token,'approve',[refs.amm,amount]);
   const tx={from:wallet,to:refs.amm,data:market.encodeFunctionData('deposit',[base,BigInt(amount)/2n]),value:'0x0',chainId:'0x7a69'};
   const deposit=mode=>operation({storage:memory,op:'Deposit base',net,tx,call,lock:opts.lock,mode,context:()=>{},prepare:async()=>{
     await call('eth_call',[tx,'latest']);return 'Anvil only';
   },approve:()=>true});
   assert.match(await deposit('send'),/Submitted/);
   assert.match(await deposit('send'),/Finalized/);
   assert.match(await deposit('repeat'),/Submitted/);
   assert.match(await deposit('recover'),/Finalized/);
   assert.equal(journal(memory,31337)[0].previous.length,1);
   console.log('PASS two intentional reserve deposits, ordinary double click ignored');
   await send(usd,token,'approve',[refs.amm,'1000000000']);
   const time=Number(BigInt((await call('eth_getBlockByNumber',['latest',false])).timestamp));
   await send(refs.amm,market,'attest',[100000000,time],verifier);
   await send(refs.amm,market,'observe',[[100000000,100000000,amount,time,10,4,2,-1]],reporter);
   const head=await call('eth_getBlockByNumber',['latest',false]);
   const at={...block,tag:head.number,height:Number(BigInt(head.number)),hash:head.hash,time:Number(BigInt(head.timestamp))*1000};
   const fresh=await reader.verify(data,c,call,pin,at);
   const next=await reader.inspect(fresh,at,call);
   assert.equal(next.base.actual,BigInt(amount));assert.ok(next.recentEvents.some(e=>e.name==='Capital'));
   const quote=await reader.prepare(fresh,at,true,unit,wallet);
   assert.equal(quote.minOutput,BigInt(unit));assert.equal(quote.to,refs.amm);
   const result=await call('eth_call',[{from:wallet,to:quote.to,data:quote.data,value:quote.value},at.tag]);
   assert.ok(result.startsWith('0x'));
   const worker=process.env.BALANCA_ROOT+'/worker/local-check.cjs';
   if(fs.existsSync(worker)){
    const hash=await call('eth_sendTransaction',[{from:wallet,to:quote.to,data:quote.data,value:quote.value}]);
    assert.equal(BigInt((await call('eth_getTransactionReceipt',[hash])).status),1n);
    const revision=BigInt(await call('eth_call',[{to:refs.amm,data:market.encodeFunctionData('revision')},'latest']));
    const id=ethers.utils.id('anvil-proposal'),proof=ethers.utils.id('anvil-partial');
    await send(refs.hedge,hedge,'propose',[id,revision,-2n*BigInt(unit)],operator);
    const report=[id,proof,-BigInt(unit),300,-5,1000000,true];
    await send(refs.hedge,hedge,'attestReport',report,guardian);
    await send(refs.hedge,hedge,'report',report,observer);
    const residual=await call('eth_call',[{to:refs.hedge,data:hedge.encodeFunctionData('residual')},'latest']);
    assert.equal(BigInt(residual),48n*BigInt(unit));
    console.log('PASS local swap, proposed -2, witnessed partial -1, residual 48');
    await call('anvil_mine',['0x46']);
    await require(worker).indexCycle(data,{...c,key:'isolated-anvil'},call,{hedge:true});
   }
   console.log('PASS Balança unsigned swap calldata simulated on Anvil, reserves and Capital event');
  }
  console.log('PASS independent Balança manifest reader and live local reserve inspection');
 }
 console.log('PASS local Anvil · interrupted receipt, resumed, repeated plan without sending twice',JSON.stringify({sends,refs,transactions:data.contracts.map(x=>x.transactionHash)}));
}finally{node.kill('SIGTERM');}
