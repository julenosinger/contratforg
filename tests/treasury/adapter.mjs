// Offline relayer reference, ethers v5. No signer, provider, broadcast or retries.
import {ethers} from 'ethers';
import {schema} from '../../contractforge-deploy/treasury-t1/evidence.js';
const u=ethers.utils;
const types={Order:schema.slice(6,-1).split(',').map(field=>{
  const [type,name]=field.split(' ');
  return {type,name};
})};
export function prepare(order,chainId,vault){
  const domain={name:'ContractForge Treasury',version:'4',chainId,verifyingContract:u.getAddress(vault)};
  const operation=u.keccak256(u.defaultAbiCoder.encode(['uint256','bytes32','uint256'],
    [order.sourceChain,order.sourceTx,order.logIndex]));
  const digest=u._TypedDataEncoder.hash(domain,types,order);
  return {domain,types,order,digest,operation};
}
// Correlate a finalized receipt supplied by each verifier. Verify the event ABI, economic
// terms, CCTP message and canonical chain separately before issuing ANY signature.
export function sourceLog(order,receipt,canonicalBlockHash,sourceChain){
  if(BigInt(sourceChain)!==BigInt(order.sourceChain)||receipt.status!==1||
    receipt.transactionHash!==order.sourceTx||!canonicalBlockHash||canonicalBlockHash!==receipt.blockHash)
    throw Error('Mismatched receipt');
  const log=receipt.logs.find(x=>BigInt(x.logIndex)===BigInt(order.logIndex));
  if(!log||log.removed||u.getAddress(log.address)!==u.getAddress(order.emitter))throw Error('Mismatched source log');
  return log;
}
export function relayPlan(prepared,admin,verifiers,threshold,signatures){
  const {domain,order:o}=prepared;
  const digest=prepare(o,domain.chainId,domain.verifyingContract).digest;
  if(digest!==prepared.digest||!Number.isInteger(threshold)||threshold<2||threshold>8||
    signatures.length!==threshold+1)throw Error('Stale order or wrong quorum');
  const addresses=signatures.map(bytes=>u.recoverAddress(digest,bytes));
  const authorized=new Set(verifiers.map(a=>u.getAddress(a)));
  if(authorized.size!==verifiers.length||authorized.size<threshold||authorized.size>8||
    authorized.has(u.getAddress(admin))||authorized.has(u.getAddress(o.operator))||
    u.getAddress(admin)===u.getAddress(o.operator))throw Error('Invalid verifier roster');
  if(new Set(addresses).size!==addresses.length||addresses[0]!==u.getAddress(admin)||
    addresses.slice(1).some(a=>!authorized.has(a)))throw Error('Invalid role or duplicate signer');
  const sorted=signatures.slice(1).map((sig,i)=>[addresses[i+1],sig])
    .sort(([a],[b])=>BigInt(a)<BigInt(b)?-1:1);
  const packed=u.hexConcat([signatures[0],...sorted.map(([,sig])=>sig)].map(s=>u.joinSignature(u.splitSignature(s))));
  const steps=[
    ['evidence','authorize',[o,packed]],
    ['vault','lockLiquidity',[o.asset,o.gross,o.id]],
    ['vault','fulfillAndPayWithFee',[o.asset,o.gross,o.fee,o.id,o.beneficiary]]
  ];
  if(o.circleNonce!==ethers.constants.HashZero)steps.push(['evidence','bindMessage',[o.id,o.circleNonce]]);
  return steps;
}

// Before reserving an idempotency key in the application database. Unknown payment
// state fails closed. The caller must authenticate the backend and read a finalized
// fee policy at a pinned block. This adapter never charges the customer.
export function planFee({application,operation,module,gross,rate,limit,ceiling,feeVersion,backendState,capacity='fixed'}){
  if(!['fixed','unlimited'].includes(capacity))throw Error('Invalid capacity');
  const width=capacity==='unlimited'?256n:128n;
  const amount=x=>{
    if(typeof x!=='bigint' && !(typeof x==='string'&&/^(0|[1-9][0-9]{0,77})$/.test(x)))throw Error('Use integer base units');
    const n=BigInt(x);
    if(n<0n||n>=1n<<width)throw Error('Amount out of range');
    return n;
  };
  const [total,bps,operating,absolute,version]=[gross,rate,limit,ceiling,feeVersion].map(amount);
  if(!total||!version||bps>operating||operating>absolute||absolute>2000n)throw Error('Invalid fee policy');
  for(const id of [application,operation,module])
    if(!u.isHexString(id,32)||BigInt(id)===0n)throw Error('Missing canonical identifier');
  if(backendState!=='unbilled')throw Error('Reconcile existing or uncertain backend charge first');
  const fee=total*bps/10000n;
  const turbo=module.toLowerCase()===u.id('Turbo Bridge');
  return {
    reservation:u.keccak256(u.defaultAbiCoder.encode(['bytes32','bytes32'],[application,operation])),
    path:turbo?'signed-order':fee?'bill-and-collect':'zero-fee',
    version:version.toString(),fee:fee.toString(),net:(turbo?total-fee:total).toString()
  };
}
