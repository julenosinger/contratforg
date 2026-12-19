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
  const protocol=intent.projectId==='efcfe2e4f5f9589e6ba399f12fb674d53fc30c8477075cea0cb5259bce07ade3'
    ?{version:4,protocolRevision:'23623ce7edf5c54ebf2587c28bdf163dfdbbb2ba',...(artifact.name==='HedgeMandate'?{positionMaxAge:300}:{})}
    :{version:1};
  return {...intent,contractName:artifact.name,...protocol,network:network.label,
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
  check(equal(r.transactionHash,txHash) && quantity(r.status) && BigInt(r.status)===1n && r.contractAddress && r.to===null && equal(r.from,intent.wallet) && word(r.blockHash) && quantity(r.blockNumber),'Creation reverted or receipt mismatch');
  const tx=await call('eth_getTransactionByHash',[txHash]);
  check(tx && equal(tx.hash,txHash) && equal(tx.from,intent.wallet) && tx.to===null && quantity(tx.value) && BigInt(tx.value)===0n && quantity(tx.nonce) &&
    (tx.chainId==null||BigInt(tx.chainId)===BigInt(net.chainIdDec)) &&
    equal(tx.blockHash,r.blockHash) && tx.blockNumber===r.blockNumber && hashCode(tx.input)===intent.initCodeHash &&
    equal(eth().getContractAddress({from:tx.from,nonce:tx.nonce}),r.contractAddress),'Transaction or constructor mismatch');
  const block=await call('eth_getBlockByNumber',[r.blockNumber,false]);
  check(block?.number===r.blockNumber&&equal(block.hash,r.blockHash),'Receipt is not on the canonical chain');
  const runtime=await call('eth_getCode',[r.contractAddress,'latest']);
  const digest=verifyRuntime(artifact,runtime);
  check(!simHash || simHash===digest,'Runtime differs from simulated creation');
  await checkChain(call,net);
  check(equal((await getBlock(call,r.blockNumber))?.hash,r.blockHash),'Reorg during runtime read');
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
    check(expected && await finalizedRecord(call,net,expected) && canonical(expected)===canonical(r),'Manifest field or runtime mismatch');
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
// One Web Lock per account and chain, including nonce reservation and reconciliation.
// No age, timeout, nonce count or wallet disconnect is proof of a reverted creation.
export const attemptKey=i=>[i.chainId,address(i.wallet),i.initCodeHash].join(':');
const walletKey=i=>'cf:wallet:'+i.chainId+':'+address(i.wallet);
async function contextCheck(call,net,wallet,active){
  check(active(),'Project or network changed');
  await checkChain(call,net);
  check(equal((await call('eth_accounts',[]))[0],wallet),'Wallet account changed');
}
const getBlock=(call,tag)=>call('eth_getBlockByNumber',[tag,false]);
const evidenceOf=({record,previous,intent,...rest})=>rest;
function transition(store,key,s,status,updates={}){
 const current=store.get(key);
 check(current?.attemptId===s.attemptId && canonical(current)===canonical(s),'Attempt changed during reconciliation');
 const next={...s,...updates,status,changedAt:Date.now()};
 if(s.status!==status)next.history=[...s.history,{status,at:next.changedAt,hash:next.hash||null}];
 store.put(key,next);return next;
}
const quantity=x=>typeof x==='string'&&/^0x[0-9a-f]+$/i.test(x);
const word=x=>typeof x==='string'&&/^0x[0-9a-f]{64}$/i.test(x);
export async function finalityReport(call,net,height){
 if(net.chainIdDec===31337 && net.label==='Local Testnet')return {status:'Finalized',reason:'Local test only'};
 const notes=[];
 for(const [tag,status] of [['finalized','Finalized'],['safe','Confirmed']]){
   try{
    const b=await getBlock(call,tag);
    check(quantity(b?.number)&&word(b.hash),'Missing head');
    const canonical=await getBlock(call,b.number);
    check(canonical?.number===b.number&&equal(canonical.hash,b.hash),'Inconsistent head');
    notes.push(tag+' #'+BigInt(b.number)+(BigInt(b.number)<BigInt(height)?' behind inclusion':''));
    if(BigInt(b.number)>=BigInt(height))return {status,reason:notes.join(' · ')};
   }catch{notes.push(tag+' unavailable or inconsistent');}
 }
 return {status:'Included',reason:notes.join(' · ')};
}
export async function finality(call,net,height){return (await finalityReport(call,net,height)).status;}
export async function finalizedRecord(call,net,r){
 const level=await finality(call,net,r.deploymentBlock);
 await checkChain(call,net);
 const block=await getBlock(call,eth().hexValue(r.deploymentBlock));
 return level==='Finalized'&&equal(block?.hash,r.blockHash);
}
export function paidFee(r){
 return quantity(r.gasUsed)&&quantity(r.effectiveGasPrice)?String(BigInt(r.gasUsed)*BigInt(r.effectiveGasPrice)):null;
}
async function reconcile({store,call,net,artifact,intent,active,publicRead=false},snapshot,hash){
 const verifyContext=async()=>{
   if(!publicRead)return contextCheck(call,net,intent.wallet,active);
   await checkChain(call,net);check(active(),'Network changed during public read');
 };
 const key=attemptKey(intent);
 let state=store.get(key);
 check(state && canonical(state)===canonical(snapshot) && canonical(state.intent)===canonical(intent),'Attempt changed');
 await verifyContext();
 const put=(status,fields)=>state=transition(store,key,state,status,fields);
 const hold=msg=>{put('Recovery Required',{reason:msg,final:false,retryAllowed:false});throw Error(msg);};
 if(!state.attemptId){
   // Legacy hashes can prove inclusion, never release an unbound attempt.
   if(state.hash && equal(state.hash,hash)){
    const record=await inspectReceipt(call,net,artifact,intent,hash,state.simulated);
    check(record&&await finalizedRecord(call,net,record),'Legacy transaction is pending');return {record,status:'Finalized'};
   }
   throw Error('Legacy attempt lacks a verifiable nonce. Do not resend.');
 }
 check(state.attemptId && state.deploymentId===intent.deploymentId && state.wallet===intent.wallet &&
   state.chainId===net.chainIdDec && state.initCodeHash===intent.initCodeHash,'Attempt identity mismatch');
 const anchor=await getBlock(call,state.referenceBlock);
 if(!equal(anchor?.hash,state.referenceHash)||anchor.timestamp!==state.referenceTime)return hold('Reference block reorganized. Review transaction history.');
 if(!hash)hash=await discoverHash(call,state).catch(()=>null);
 if(!hash)return hold('Submission uncertain. Attach the existing transaction hash to resume.');
 check(/^0x[\da-f]{64}$/i.test(hash),'Invalid transaction hash');
 const tx=await call('eth_getTransactionByHash',[hash]);
 if(!tx){
  if(state.inclusion)return hold('Transaction disappeared after inclusion');
  check(equal(state.hash,hash),'Transaction not found');
  return state;
 }
 check(equal(tx.hash,hash)&&equal(tx.from,intent.wallet)&&quantity(tx.nonce)&&BigInt(tx.nonce)===BigInt(state.nonce)&&
   (tx.chainId==null||BigInt(tx.chainId)===BigInt(intent.chainId)),'Not this attempt or nonce');
 const replaced=state.hash&&!equal(hash,state.hash);
 if(!quantity(tx.value)||typeof tx.input!=='string'||!/^0x([0-9a-f]{2})*$/i.test(tx.input)||tx.to===undefined)
   return hold('Incomplete RPC creation fields. Recheck without signing.');
 const creationMatches=tx.to===null && hashCode(tx.input)===intent.initCodeHash && BigInt(tx.value)===0n;
 const cancellation=(replaced||!state.hash||state.replacedHash)&&equal(tx.to,intent.wallet)&&tx.input==='0x'&&BigInt(tx.value)===0n;
 if(!creationMatches&&!cancellation)return hold(replaced?'Other replacement needs manual review':
   'Creation data inconsistent · check destination, value and init hash. No replacement established.');
 if(tx.blockNumber!=null)check(BigInt(tx.blockNumber)>BigInt(state.referenceBlock),'Receipt predates submission');
 const r=await call('eth_getTransactionReceipt',[hash]);
 if(!r){
   if(state.inclusion)return hold('Inclusion lost. Wait for canonical receipt.');
   if(!replaced && creationMatches)put('Submitted',{hash,final:false,retryAllowed:false});
   return state;
 }
 check(equal(r.transactionHash,hash)&&equal(r.blockHash,tx.blockHash)&&tx.blockNumber===r.blockNumber&&
    quantity(r.status)&&word(r.blockHash)&&equal(r.from,state.wallet)&&BigInt(r.blockNumber)>BigInt(state.referenceBlock),'Stale or unrelated receipt');
 const b=await getBlock(call,r.blockNumber);
 if(!equal(b?.hash,r.blockHash)||BigInt(b.timestamp)<BigInt(state.referenceTime))return hold('Noncanonical inclusion');
 if(state.inclusion&&!equal(state.inclusion,r.blockHash)&&state.status!=='Recovery Required')return hold('Inclusion changed. Recheck before recovery.');
 if(replaced||cancellation)put('Replaced',{replacedHash:state.hash||null,hash});
 const {status:level,reason}=await finalityReport(call,net,r.blockNumber);
 const reverted=BigInt(r.status)===0n;
 check(reverted || BigInt(r.status)===1n,'Receipt has no outcome');
 let record;
 if(!reverted&&creationMatches){
   record=await inspectReceipt(call,net,artifact,intent,hash,state.simulated);
   if(!record || !equal(record.blockHash,r.blockHash))return hold('Receipt changed during runtime verification');
 }
 await verifyContext();
 if(!equal((await getBlock(call,r.blockNumber))?.hash,r.blockHash))return hold('Reorg during verification');
 put(level==='Finalized'?'Confirmed':level,{hash,final:false,retryAllowed:false,inclusion:r.blockHash,
   includedAt:r.blockNumber,reason,fee:paidFee(r),contractAddress:record?.address??null});
 if(level==='Finalized'){
  if(reverted||cancellation)put(reverted?'Reverted':'Replaced',{final:true,retryAllowed:false});
  else put('Finalized',{record,final:true});
 }
 return state;
}
export async function recoverAttempt({call,net,wallet,store,lock,artifacts,build,hash,active,approve=()=>false,onRecord}){
 await contextCheck(call,net,wallet,active);
 const tx=await call('eth_getTransactionByHash',[hash]);
 check(tx&&equal(tx.from,wallet),'Unknown sender');
 const find=()=>store.list().filter(s=>s?.attemptId && s.wallet===address(wallet)&&s.chainId===net.chainIdDec&&
   s.intent.projectId===build.projectId&&BigInt(s.nonce)===BigInt(tx.nonce)&&s.status!=='Rejected');
 const candidates=find();check(candidates.length===1,'Ambiguous or stale attempt');
 const old=candidates[0];
 return lock(walletKey(old),async()=>{
  const list=find();check(list.length===1&&canonical(list[0])===canonical(old),'Attempt changed while waiting for lock');
  const s=list[0],artifact=artifacts[s.intent.contract];
  const intent=await identity(build,artifact,s.intent.constructorArguments,net.chainIdDec,wallet);
  const next=await reconcile({store,call,net,artifact,intent,active},s,hash);
  if(next.status==='Finalized')await onRecord(next.record);
  if(next.final&&equal(next.hash,hash)&&['Reverted','Replaced'].includes(next.status)&&await approve(next)){
    await contextCheck(call,net,wallet,active);
    check(equal((await getBlock(call,next.includedAt))?.hash,next.inclusion),'Reorganized receipt');
    transition(store,attemptKey(intent),next,next.status,{retryAllowed:true});
  }
  return next.status;
 });
}
export async function deployPlan({steps,artifacts,build,net,call,wallet,store,confirm,onRecord,lock,active,reserved=()=>false,known=()=>[],onProgress=()=>{}}){
 planCheck(steps,artifacts);
 const refs=Object.create(null);
 const context=()=>contextCheck(call,net,wallet,active);
 for(const step of steps){
  const artifact=artifacts[step.contract];
  check(artifact.name!=='Mock','The bundled mock token is local only');
  const args=resolveArgs(step.args,refs),intent=await identity(build,artifact,args,net.chainIdDec,wallet);
  const key=attemptKey(intent);
  await lock(walletKey(intent),async()=>{
   await context();
   let state=store.get(key);
   const found=known().filter(x=>x.chainId===intent.chainId&&equal(x.wallet,intent.wallet)&&equal(x.initCodeHash,intent.initCodeHash));
   if(found.length){
    check(!state?.attemptId||state.retryAllowed||equal(state.hash,found[0].transactionHash),'Resolve local nonce conflict before continuing');
    check(found.length===1,'Multiple matching creations. Review registry.');
    const r=await inspectReceipt(call,net,artifact,intent,found[0].transactionHash,state?.simulated);
    check(r&&equal(r.address,found[0].address)&&r.runtimeBytecodeHash===found[0].runtimeBytecodeHash&&
      await finalizedRecord(call,net,r),'Existing creation requires recovery. Do not resend.');
    await context();
    refs[step.alias]=r.address;await onRecord(r);return;
   }
   if(state)check(canonical(state.intent)===canonical(intent),'Another identity owns this creation');
   if(state?.retryAllowed && state.status!=='Rejected'){
    check(state.final&&['Reverted','Replaced'].includes(state.status)&&equal((await getBlock(call,state.includedAt))?.hash,state.inclusion)
       && await finality(call,net,state.includedAt)==='Finalized','Prior failure must still be final');
   }
   if(!state || state.retryAllowed){
    const tx={from:address(wallet),data:creation(artifact,args),value:'0x0',chainId:eth().hexValue(net.chainIdDec)};
    const gas=await call('eth_estimateGas',[tx]);
    const simulated=verifyRuntime(artifact,await call('eth_call',[tx,'latest']));
    await context();
    const nonce=await call('eth_getTransactionCount',[tx.from,'pending']);
    check(await confirm({step,args,gas:BigInt(gas).toString(),intent,simulated,nonce}),'Cancelled before sending');
    await context();
    const b=await getBlock(call,'latest');
    check(b?.hash&&b.timestamp&&b.number&&BigInt(await call('eth_getTransactionCount',[tx.from,'pending']))===BigInt(nonce),'Nonce changed during review');
    check(!reserved(nonce)&&!store.list().some(other=>other?.wallet===tx.from&&other.chainId===net.chainIdDec&&!other.retryAllowed&&
      other.status!=='Finalized' && BigInt(other.nonce)===BigInt(nonce)),'Nonce belongs to an unresolved attempt');
    check(canonical(store.get(key))===canonical(state),'Concurrent attempt');
    const now=Date.now();
    state={intent,attemptId:crypto.randomUUID(),deploymentId:intent.deploymentId,wallet:tx.from,chainId:intent.chainId,
      initCodeHash:intent.initCodeHash,nonce,createdAt:now,referenceBlock:b.number,referenceHash:b.hash,referenceTime:b.timestamp,
      status:'Recovery Required',simulated,history:[{status:'Awaiting wallet',at:now}],previous:state?[...(state.previous||[]),evidenceOf(state)]:[]};
    store.put(key,state);
    onProgress(intent,'Awaiting signature');
    let hash;
    try{hash=await call('eth_sendTransaction',[{...tx,nonce}]);}
    catch(e){
      if(Number(e.code)===4001)transition(store,key,state,'Rejected',{retryAllowed:true});
      onProgress(intent,Number(e.code)===4001?'Rejected':'Recovery Required');
      throw e;
    }
    state=transition(store,key,state,'Submitted',{hash});onProgress(intent,'Submitted',hash);
   }
   const next=await reconcile({store,call,net,artifact,intent,active},state,state.hash);
   onProgress(intent,next.status,next.hash);
   check(next.status==='Finalized'&&next.record,next.status+' · '+(next.hash||'unknown transaction')+' · resume after finality');
   refs[step.alias]=next.record.address;await onRecord(next.record);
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

// Read-only binary search over canonical history. Older transactions can always be attached by hash.
export async function discoverHash(call,state){
 const latest=await getBlock(call,'latest');
 let top=BigInt(latest.number),low=BigInt(state.referenceBlock)+1n;
 // The account nonce at the end of a block identifies the first possible inclusion.
 const count=async n=>BigInt(await call('eth_getTransactionCount',[state.wallet,'0x'+n.toString(16)]));
 if(low>top||await count(top)<=BigInt(state.nonce))return null;
 while(low<top){
   const mid=(low+top)/2n;
   if(await count(mid)>BigInt(state.nonce))top=mid;else low=mid+1n;
 }
 const b=await call('eth_getBlockByNumber',['0x'+low.toString(16),true]);
 return b?.transactions?.find(t=>equal(t.from,state.wallet)&&BigInt(t.nonce)===BigInt(state.nonce))?.hash||null;
}

// Resume the persisted intent under the original nonce lock. Public RPC only.
// No account impersonation, send path or permission to reopen a failed attempt.
export async function followAttempt({store,call,net,artifacts,build,active,lock,onRecord},id){
 return lock(walletKey(id),async()=>{
  const state=store.get(attemptKey(id));
  check(state?.attemptId===id.attemptId&&state.chainId===net.chainIdDec&&active(),'Stale recovery');
  if(state.final||state.status==='Rejected')return state;
  const artifact=artifacts[state.intent.contract];
  const intent=await identity(build,artifact,state.intent.constructorArguments,net.chainIdDec,state.wallet);
  let hash=state.hash;
  if(hash&&!await call('eth_getTransactionByHash',[hash]))hash=await discoverHash(call,state).catch(()=>null)||hash;
  const result=await reconcile({store,call,net,artifact,intent,active,publicRead:true},state,hash);
  if(active()&&result.status==='Finalized')await onRecord(result.record);
  return result;
 });
}
