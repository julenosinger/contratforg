// Public chain metadata only. Never send a constructor, account or private draft to a fallback.
import {genesis,alternatives} from './identities.js';
export const buildSettings=Object.freeze({optimizer:true,optimizerRuns:200,viaIR:false,evmVersion:'shanghai'});
export function checkBuild(build,args){
  const match=Object.entries(buildSettings).every(([k,v])=>build[k]===v);
  if(!match||build.compiler!=='0.8.24'||build.compilerSHA256!=='fb59b825b7d57f9de89cd9de2415b12aab1fcc7eb2573fd2bf5c9b969eacf4d9')
    throw Error('Unsupported Treasury compiler or settings.');
  if(!Number.isSafeInteger(args)||args<0||args%32||![build.initBytes,build.runtimeBytes].every(n=>Number.isSafeInteger(n)&&n>0)||
    build.runtimeBytes>24576||build.initBytes+args>49152)throw Error('Incompatible Treasury size or constructor.');
}
async function publicRead(url,method,params){
  const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({jsonrpc:'2.0',id:1,method,params}),signal:AbortSignal.timeout(7000)});
  if(!res.ok)throw Error('Chain metadata unavailable');
  const {result}=await res.json();
  if(!result)throw Error('Missing network evidence');
  return result;
}
export async function identity(network,provider,read=publicRead){
  const chain=network.chainIdDec;
  if(!network.solidityDeploy||chain===46623||Number(await provider.send('eth_chainId',[]))!==chain)
    throw Error('Incompatible Treasury network.');
  if(genesis[chain]){
    const block=await provider.send('eth_getBlockByNumber',['0x0',false]);
    if(block?.hash!==genesis[chain])throw Error('Genesis mismatch or unavailable.');
    return block.hash;
  }
  // Some RPCs prune genesis. Require a matching historical header in both views.
  const height=Number(await provider.send('eth_blockNumber',[]))-256;
  if(!Number.isSafeInteger(height)||height<=0)throw Error('Missing chain history');
  const params=['0x'+height.toString(16),false];
  const wallet=await provider.send('eth_getBlockByNumber',params);
  const other=await read(network.rpc,'eth_getBlockByNumber',params);
  if(!/^0x[0-9a-f]{64}$/i.test(wallet?.hash)||wallet.hash!==other?.hash)throw Error('Network checkpoint mismatch');
  return wallet.hash;
}
export async function preflight(build,network,provider,from,data,read=publicRead){
  if(build.chain!==network.chainIdDec||!/^0x(?:[a-f0-9]{2})+$/i.test(data))throw Error('Mismatched deployment input.');
  checkBuild(build,(data.length-2)/2-build.initBytes);
  const fingerprint=await identity(network,provider,read);
  let block;
  try{block=await provider.send('eth_getBlockByNumber',['latest',false]);}
  catch{ /* Gas envelope only. Estimation must still work on the actual signer provider. */ }
  if(!block?.gasLimit&&alternatives[build.chain]){
    const url=alternatives[build.chain];
    if(Number(await read(url,'eth_chainId',[]))!==build.chain||
       (await read(url,'eth_getBlockByNumber',['0x0',false])).hash!==fingerprint)throw Error('Unverified fallback');
    block=await read(url,'eth_getBlockByNumber',['latest',false]);
  }
  let cap=BigInt(block.gasLimit);
  if([998,999].includes(build.chain)){
    const big=await provider.send('eth_usingBigBlocks',[from]);
    cap=big===true?30000000n:3000000n;
  }
  const gas=BigInt((await provider.estimateGas({from,data})).toString());
  if(gas<=0n||gas>cap)throw Error('Constructor exceeds available gas. Check block type and network limits.');
  return {fingerprint,gas:String(gas),blockBudget:String(cap)};
}

// Use only the selected provider. An estimate alone does not attest the runtime.
export async function simulateRuntime(provider,from,data,gas,runtimeHash,utils=ethers.utils){
  const runtime=await provider.call({from,data,gasLimit:gas});
  if(!runtime||runtime==='0x'||utils.keccak256(runtime)!==runtimeHash)
    throw Error('Simulated runtime differs from the reviewed build.');
}
