import {canonical,check,sha} from './project.js';
import {address,checkChain,equal,finality,publicStore,discoverHash} from './deployment.js';

const prefix='cf:wizard-tx:';
const digest=tx=>sha(canonical({...tx,from:address(tx.from),to:address(tx.to),data:tx.data.toLowerCase()}));
const valid=h=>/^0x[\da-f]{64}$/i.test(h);
const read=(storage,k)=>JSON.parse(storage.getItem(k)||'null');
export function journal(storage,chain){
 return Object.keys(storage).filter(k=>k.startsWith(prefix)).map(k=>({key:k,...read(storage,k)}))
   .filter(s=>Number(s.tx.chainId)===chain).sort((a,b)=>(b.at||0)-(a.at||0));
}
const open=s=>!s.final&&s.status!=='Rejected';
export function reserved(storage,chain,wallet,nonce){
 return journal(storage,chain).some(s=>equal(s.tx.from,wallet)&&open(s)&&(s.nonce==null||BigInt(s.nonce)===BigInt(nonce)));
}
const matches=(tx,t)=>equal(tx.to,t.to)&&equal(tx.input,t.data)&&BigInt(tx.value)===BigInt(t.value);
const describe=s=>[s.status,s.reason,s.hash].filter(Boolean).join(' · ');

// Never infer the outcome of a wallet request from elapsed time or a higher pending nonce.
async function inspect(s,call,net,hint){
 const hold=reason=>({status:'Recovery Required',reason,final:false});
 const block=n=>call('eth_getBlockByNumber',[n,false]);
 const t=s.tx;
 const legacy=s.nonce==null;
 if(!legacy){
   const anchor=await block(s.referenceBlock);
   if(!equal(anchor?.hash,s.referenceHash)||anchor.timestamp!==s.referenceTime)return hold('Reference block reorganized');
 }else if(!s.hash)return hold('Legacy submission lacks nonce and hash. Review wallet history independently.');
 let hash=hint||s.hash;
 if(hash)check(valid(hash),'Enter a full transaction hash');
 let tx=hash&&await call('eth_getTransactionByHash',[hash]);
 if(!hint&&!legacy&&!tx?.blockHash){
   const found=await discoverHash(call,{...s,wallet:t.from});
   if(found){hash=found;tx=await call('eth_getTransactionByHash',[hash]);}
 }
 if(!tx)return hold(s.inclusion?'Transaction disappeared after inclusion':'No canonical match yet. Attach the wallet hash or check again.');
 check(equal(tx.hash,hash)&&equal(tx.from,t.from)&&(tx.chainId==null||Number(tx.chainId)===net.chainIdDec)
  &&(legacy?equal(hash,s.hash):BigInt(tx.nonce)===BigInt(s.nonce)),'Transaction belongs to a different attempt');
 const same=matches(tx,t),cancel=equal(tx.to,t.from)&&tx.input==='0x'&&BigInt(tx.value)===0n;
 check(same||(!legacy&&cancel),'Replacement has different effects. Review separately.');
 const replaced=!!(s.hash&&!equal(s.hash,hash))||cancel;
 const update={hash,reason:'',final:false};
 if(replaced&&s.hash&&!equal(s.hash,hash))update.replaced=[...(s.replaced||[]),s.hash];
 const r=await call('eth_getTransactionReceipt',[hash]);
 if(!r)return s.inclusion?hold('Receipt disappeared after inclusion'):{...update,status:replaced?'Replaced':'Submitted'};
 const b=await block(r.blockNumber);
 if(!equal(r.transactionHash,hash)||!equal(r.from,t.from)||!equal(r.to,tx.to)||!equal(b?.hash,r.blockHash)||
  !equal(tx.blockHash,b.hash)||BigInt(tx.blockNumber)!==BigInt(r.blockNumber)||BigInt(b.number)!==BigInt(r.blockNumber)||
  (!legacy&&(BigInt(r.blockNumber)<=BigInt(s.referenceBlock)||BigInt(b.timestamp)<BigInt(s.referenceTime)))||
  !['0x0','0x1'].includes(r.status))return hold('Inconsistent or stale inclusion');
 if(s.inclusion&&!equal(s.inclusion,r.blockHash)&&s.status!=='Recovery Required')return hold('Inclusion changed. Verify again.');
 const level=await finality(call,net,r.blockNumber);
 if(!equal((await block(r.blockNumber))?.hash,r.blockHash))return hold('Block changed during verification');
 return {...update,inclusion:r.blockHash,height:r.blockNumber,level,final:level==='Finalized',
  status:cancel?'Replaced':BigInt(r.status)===0n?'Reverted':level,reason:cancel?'Wallet cancellation · '+level:BigInt(r.status)===0n?level:''};
}

// The signer, chain and nonce share a Web Lock with creation transactions.
// Each intentional repeat has a new identity and preserves all prior attempts.
export async function operation({storage,net,call,lock,context,op,tx,mode='check',hint='',prepare,approve}){
 const wallet=address(tx.from),chain=net.chainIdDec,id=await digest(tx);
 check(chain===Number(tx.chainId)&&valid('0x'+id),'Invalid intent');
 const verify=async()=>{
  await checkChain(call,net);
  check(equal((await call('eth_accounts',[]))[0],wallet),'Connect the original owner account');
  await context();
 };
 const locate=async()=>{
  const rows=[];
  for(const r of journal(storage,chain))if(equal(r.tx.from,wallet)&&await digest(r.tx)===id)rows.push(r);
  check(rows.length<=1,'Conflicting local records. Review each transaction before sending.');
  return rows[0]?.key||prefix+id;
 };
 const key=await locate(),snapshot=storage.getItem(key);
 return lock('cf:wallet:'+chain+':'+wallet,async()=>{
  await verify();
  check(key===await locate()&&storage.getItem(key)===snapshot,'Attempt changed while waiting for lock');
  let state=read(storage,key);
  const unchanged=()=>check(canonical(read(storage,key))===canonical(state),'Journal changed during review');
  const write=patch=>{
   unchanged();
   const at=Date.now(),history=state?.history||[];
   const updated={...state,...patch,history:[...history,{at,status:patch.status,hash:patch.hash||state?.hash||null}]};
   storage.setItem(key,JSON.stringify(updated));state=updated;return describe(updated);
  };
  if(state&&state.status!=='Rejected'){
    const result=await inspect(state,call,net,hint.trim());
    await verify();
    const msg=write(result);
    if(mode!=='repeat'||!state.final)return msg+(state.final?' · Use the explicit repeat action for a new intent.':'');
  }
  if(mode==='recover')return state?describe(state):'No matching record';
  check(mode!=='repeat'||state?.final,'Verify a finalized operation before repeating');
  const text=await prepare();
  if(mode==='check')return 'Simulation succeeded';
  check(mode==='send'||mode==='repeat','Unknown action');
  const nonce=await call('eth_getTransactionCount',[wallet,'pending']);
  check(await approve(text,nonce,state),'Cancelled');
  const b=await call('eth_getBlockByNumber',['latest',false]);
  await verify();unchanged();
  check(valid(b?.hash)&&b.number&&b.timestamp&&BigInt(await call('eth_getTransactionCount',[wallet,'pending']))===BigInt(nonce),'Nonce changed during review');
  check(!reserved(storage,chain,wallet,nonce)&&!publicStore(storage).list().some(s=>equal(s.wallet,wallet)&&s.chainId===chain&&!s.retryAllowed&&s.status!=='Finalized'&&(s.nonce==null||BigInt(s.nonce)===BigInt(nonce))),'Nonce reserved by another unresolved submission');
  const {previous=[],...old}=state||{};
  const next={op,tx,at:Date.now(),operationId:crypto.randomUUID(),intentId:id,nonce,referenceBlock:b.number,referenceHash:b.hash,
    referenceTime:b.timestamp,status:'Recovery Required',final:false,previous:state?[...previous,old]:[]};
  await verify();unchanged();
  storage.setItem(key,JSON.stringify(next));state=next;
  let hash;
  try{hash=await call('eth_sendTransaction',[{...tx,nonce}]);}
  catch(e){if(Number(e.code)===4001)write({status:'Rejected'});throw e;}
  check(valid(hash),'Uncertain submission. Reconcile the reserved nonce.');
  return write({status:'Submitted',hash});
 });
}
