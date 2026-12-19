// Public creation evidence only. Never signs, switches chains or retries a send.
import {check,standard,defaults,balanca,openzeppelin,compile,artifacts} from './project.js';
import {buildInfo,identity,address,equal,inspectReceipt,checkChain,finalityReport,paidFee} from './deployment.js';
export const v4='efcfe2e4f5f9589e6ba399f12fb674d53fc30c8477075cea0cb5259bce07ade3';
export const contracts=['BalancaAMM.sol:BalancaAMM','HedgeMandate.sol:HedgeMandate'];
export const validHash=x=>typeof x==='string'&&/^0x[0-9a-f]{64}$/i.test(x);
export async function recoveryBuild(){
 const input=standard(await balanca(),defaults(),await openzeppelin());
 const {compiler,output}=await compile(input,'0.8.30');
 const meta=await buildInfo(input,compiler);
 check(meta.projectId===v4,'Unexpected compiler or sources');
 return {meta,all:artifacts(output),pinned:true};
}
export async function readCreation(call,net,p,index,hash,amm){
 check(p.meta.projectId===v4&&validHash(hash),'Expected pinned V4 and a transaction hash');
 const a=p.all[contracts[index]],abi=new ethers.utils.Interface(a.abi);
 await checkChain(call,net);
 const [tx,r]=await Promise.all([call('eth_getTransactionByHash',[hash]),call('eth_getTransactionReceipt',[hash])]);
 if(!tx||!r)return {status:'Submitted',hash,reason:'Waiting for transaction and receipt'};
 check(equal(tx.hash,hash)&&tx.to===null&&tx.value==='0x0'&&/^0x[0-9a-f]+$/i.test(tx.nonce)&&
   (tx.chainId==null||BigInt(tx.chainId)===BigInt(net.chainIdDec)),'Incomplete or inconsistent creation data');
 const prefix='0x'+a.evm.bytecode.object;
 check(typeof tx.input==='string'&&tx.input.toLowerCase().startsWith(prefix),'Wrong creation bytecode or incomplete RPC input');
 const args=ethers.utils.defaultAbiCoder.decode(abi.deploy.inputs,'0x'+tx.input.slice(prefix.length)).map(String);
 const intent=await identity(p.meta,a,args,net.chainIdDec,tx.from);
 check(ethers.utils.keccak256(tx.input)===intent.initCodeHash,'Constructor encoding mismatch');
 check(index===0?equal(args[2],tx.from):amm&&equal(args[0],amm.address)&&equal(amm.wallet,tx.from),'Wrong treasury or mandate vault');
 check(equal(r.from,tx.from)&&r.to===null&&equal(r.transactionHash,hash)&&validHash(r.blockHash)&&
  equal(r.blockHash,tx.blockHash)&&tx.blockNumber===r.blockNumber&&/^0x[0-9a-f]+$/i.test(r.blockNumber),'Receipt conflicts with transaction');
 const block=async tag=>call('eth_getBlockByNumber',[tag,false]);
 const canonical=async()=>{
   const b=await block(r.blockNumber);
   check(b?.number===r.blockNumber&&equal(b.hash,r.blockHash),'Receipt reorganized');
 };
 await canonical();
 const head=await finalityReport(call,net,r.blockNumber);
 const info={...head,hash,fee:paidFee(r),nonce:tx.nonce,height:r.blockNumber};
 if(r.status==='0x0'){
   await canonical();await checkChain(call,net);
   return {...info,status:head.status==='Finalized'?'Reverted':head.status,reason:'Revert observed · '+head.reason};
 }
 const record=await inspectReceipt(call,net,a,intent,hash);
 check(record&&equal(record.blockHash,r.blockHash)&&equal(record.address,r.contractAddress),'Receipt changed while reading');
 const runtime=await call('eth_getCode',[record.address,r.blockNumber]);
 check(ethers.utils.keccak256(runtime)===record.runtimeBytecodeHash,'Historical runtime mismatch');
 const read=async key=>{
   const raw=await call('eth_call',[{to:record.address,data:abi.encodeFunctionData(key)},r.blockNumber]);
   return String(abi.decodeFunctionResult(key,raw)[0]);
 };
 const keys=index?['vault','account','reconciler']:['base','usd','treasury','guardian','reporter','verifier','target','maxSize'];
 const values=await Promise.all(keys.map(read));
 check(values.every((v,i)=>v===args[i]),'Constructor and initial state differ');
 if(index)check(await read('MAX_AGE')==='300','Unexpected mandate lifetime');
 await canonical();await checkChain(call,net);
 return {...info,address:address(record.address),record:head.status==='Finalized'?record:null};
}
