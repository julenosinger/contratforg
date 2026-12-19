import {check,sha,canonical} from './project.js';

const eth=()=>globalThis.ethers.utils;
export const hashCode=hex=>eth().keccak256(hex);
export const address=a=>eth().getAddress(a);
export const json=x=>JSON.stringify(x,(_,v)=>typeof v==='bigint'?v.toString():v,2);
export const equal=(a,b)=>typeof a==='string' && typeof b==='string' && a.toLowerCase()===b.toLowerCase();
export function resolveArgs(args,references){
  return args.map(a=>{
    if(Array.isArray(a))return resolveArgs(a,references);
    if(typeof a==='string' && a.startsWith('$')){
      const alias=a.slice(1);
      check(Object.hasOwn(references,alias),'Dependency must be deployed first: '+a);
      return references[alias];
    }
    check(typeof a!=='number' || Number.isSafeInteger(a),'Use decimal strings for large integers');
    return a;
  });
}
export function creation(artifact,args){
  check(artifact?.deployable,'Choose a concrete contract with resolved libraries');
  const abi=new (eth().Interface)(artifact.abi);
  return '0x'+artifact.evm.bytecode.object+abi.encodeDeploy(args).slice(2);
}
export function verifyRuntime(artifact,actual,expected){
  const code=artifact.evm.deployedBytecode, base=code.object;
  check(/^0x(?:[0-9a-f]{2})+$/i.test(actual) && actual.length===base.length+2,'Runtime missing or length mismatch');
  if(expected)check(equal(actual,expected),'Runtime differs from preflight simulation');
  const bytes=eth().arrayify(actual);
  for(const refs of Object.values(code.immutableReferences||{})){
    let value;
    for(const {start,length} of refs){
      const next=eth().hexlify(bytes.slice(start,start+length));
      check(!value || next===value,'Inconsistent immutable'); value=next;
      bytes.fill(0,start,start+length);
    }
  }
  check(eth().hexlify(bytes)==='0x'+base,'Runtime differs from compiler output');
  return hashCode(actual);
}
export async function buildInfo(input,compiler){
  const sourceHash=await sha(canonical(input.sources)), settingsHash=await sha(canonical(input.settings));
  const id={sourceHash,settingsHash,compilerVersion:compiler.version,compilerHash:compiler.sha256};
  return {...id,projectId:await sha(canonical(id))};
}
export async function identity(build,artifact,args,chainId,wallet){
  const data=creation(artifact,args);
  const intent={...build,contract:artifact.id,constructorArguments:args,wallet:address(wallet),chainId,
    creationBytecodeHash:hashCode('0x'+artifact.evm.bytecode.object),initCodeHash:hashCode(data)};
  return {...intent,deploymentId:await sha(canonical(intent))};
}
export function registryEntry(intent,artifact,network,receipt,runtimeBytecodeHash){
  return {...intent,contractName:artifact.name,version:1,network:network.label,
    environment:network.isMainnet?'mainnet':'testnet',address:address(receipt.contractAddress),
    abi:artifact.abi,runtimeBytecodeHash,transactionHash:receipt.transactionHash,
    deploymentBlock:Number(BigInt(receipt.blockNumber)),blockHash:receipt.blockHash,
    explorerURL:network.explorer+'/address/'+address(receipt.contractAddress),verificationStatus:'receipt-and-runtime'};
}
export const manifest=records=>({schema:'contractforge.deployment/v1',contracts:records});
export async function checkChain(call,net){
  check(BigInt(await call('eth_chainId',[]))===BigInt(net.chainIdDec),'Wallet or RPC network changed');
}
export async function inspectReceipt(call,net,artifact,intent,txHash,simHash){
  await checkChain(call,net);
  check(/^0x[0-9a-f]{64}$/i.test(txHash),'Invalid transaction hash');
  const r=await call('eth_getTransactionReceipt',[txHash]);
  if(!r)return null;
  check(equal(r.transactionHash,txHash) && BigInt(r.status)===1n && r.contractAddress,'Creation reverted or receipt mismatch');
  const tx=await call('eth_getTransactionByHash',[txHash]);
  check(tx && equal(tx.hash,txHash) && equal(tx.from,intent.wallet) && tx.to===null && BigInt(tx.value)===0n &&
    equal(tx.blockHash,r.blockHash) && tx.blockNumber===r.blockNumber && hashCode(tx.input)===intent.initCodeHash &&
    equal(eth().getContractAddress({from:tx.from,nonce:tx.nonce}),r.contractAddress),'Transaction or constructor mismatch');
  const block=await call('eth_getBlockByNumber',[r.blockNumber,false]);
  check(equal(block?.hash,r.blockHash),'Receipt is not on the canonical chain');
  const runtime=await call('eth_getCode',[r.contractAddress,'latest']);
  const digest=verifyRuntime(artifact,runtime);
  check(!simHash || simHash===digest,'Runtime differs from simulated creation');
  await checkChain(call,net);
  return registryEntry(intent,artifact,net,r,digest);
}
export async function importManifest(data,net,artifacts,build,call){
  check(data.schema==='contractforge.deployment/v1' && Array.isArray(data.contracts) &&
    data.contracts.length>0 && data.contracts.length<=32,'Invalid manifest');
  check(Object.keys(data).sort().join(',')==='contracts,schema','Unexpected manifest fields');
  const list=[];
  for(const r of data.contracts){
    check(r.chainId===net.chainIdDec && r.environment===(net.isMainnet?'mainnet':'testnet'),'Manifest network mismatch');
    const a=artifacts[r.contract];
    check(a?.deployable,'Compile the original project before verifying');
    const intent=await identity(build,a,r.constructorArguments,r.chainId,r.wallet);
    const expected=await inspectReceipt(call,net,a,intent,r.transactionHash);
    check(expected && canonical(expected)===canonical(r),'Manifest field or runtime mismatch');
    check(!list.some(e=>e.address===expected.address),'Duplicate contract');
    list.push(expected);
  }
  return list;
}
export function planCheck(steps,artifacts){
  check(Array.isArray(steps) && steps.length>0 && steps.length<=32,'Plan requires 1 to 32 steps');
  const refs=Object.create(null);
  for(const {alias,contract,args} of steps){
    check(/^[A-Za-z][A-Za-z0-9_]{0,47}$/.test(alias) && !Object.hasOwn(refs,alias),'Invalid or duplicate alias');
    check(Array.isArray(args),'Provide a constructor arguments array');
    creation(artifacts[contract],resolveArgs(args,refs));
    refs[alias]='0x0000000000000000000000000000000000000001';
  }
}
export function publicStore(storage){
  const prefix='cf:deploy:v1:';
  return {
    get(key){return JSON.parse(storage.getItem(prefix+key)||'null');},
    put(key,value){ storage.setItem(prefix+key,JSON.stringify(value)); },
    list(){return Object.keys(storage).filter(k=>k.startsWith(prefix)).map(k=>JSON.parse(storage.getItem(k)));},
  };
}
// Each send has its own receipt and durable intent. A timeout never means a transaction failed.
export async function deployPlan({steps,artifacts,build,net,call,wallet,store,confirm,onRecord,lock,active}){
  planCheck(steps,artifacts);
  const refs=Object.create(null);
  async function context(){
    check(active(),'The project or network changed. Review the plan again.');
    await checkChain(call,net);
    check(equal((await call('eth_accounts',[]))[0],wallet),'Wallet account changed');
  }
  for(const step of steps){
    const artifact=artifacts[step.contract];
    check(artifact.name!=='Mock','The bundled mock token is local only');
    const args=resolveArgs(step.args,refs);
    const intent=await identity(build,artifact,args,net.chainIdDec,wallet);
    const key=[net.chainIdDec,address(wallet),intent.initCodeHash].join(':');
    await lock(key,async()=>{
      await context();
      let state=store.get(key);
      if(!state){
        const tx={from:address(wallet),data:creation(artifact,args),value:'0x0',chainId:eth().hexValue(net.chainIdDec)};
        const gas=await call('eth_estimateGas',[tx]);
        const runtime=await call('eth_call',[tx,'latest']);
        const simulated=verifyRuntime(artifact,runtime);
        await context();
        check(await confirm({step,args,gas:BigInt(gas).toString(),intent,simulated}), 'Cancelled before sending');
        await context();
        state={intent,status:'awaiting-wallet',simulated};
        store.put(key,state);
        let hash;
        try{hash=await call('eth_sendTransaction',[tx]);}
        catch(e){
          if(Number(e.code)===4001)store.put(key,null);
          throw e;
        }
        state={...state,status:'pending',hash};
        store.put(key,state);
      }
      check(state.intent.deploymentId===intent.deploymentId,'Same init code already recorded under another identity. Verify the existing contract.');
      check(state.hash,'Submission uncertain. Attach the existing transaction hash to resume.');
      await context();
      const record=await inspectReceipt(call,net,artifact,intent,state.hash,state.simulated);
      check(record,'Pending '+state.hash+' · resume after inclusion');
      store.put(key,{...state,status:'confirmed',record});
      refs[step.alias]=record.address;
      await onRecord(record);
    });
  }
  return refs;
}
// Read-only adapters. Existing escrows keep their address, balances and original ABI.
export function orderAdapter(version,tuple,settlement,timestamp){
  check(['stable-v1','mixed-v1','mixed-v2'].includes(version),'Unknown order book');
  const [maker,remaining,price,enabled]=tuple;
  const row={version,maker,remainingA:String(remaining),priceB1e6:String(price),
    active:version==='stable-v1'?Boolean(enabled):BigInt(remaining)>0n};
  if(version==='mixed-v2'){
    const [total,paid,fees,expiry]=settlement;
    const expired=timestamp==null?null:BigInt(expiry)<=BigInt(timestamp);
    Object.assign(row,{totalA:String(total),paidB:String(paid),feesB:String(fees),expiry:String(expiry),expired});
    if(row.active)row.active=expired===null?null:!expired;
  }
  return row;
}
