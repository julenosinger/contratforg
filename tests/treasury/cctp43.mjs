// Read-only, ethers v5. No provider key, retries of writes or transaction signing.
// A successful parse does NOT authenticate a message. Pin RPC reads to one finalized block.
import {ethers} from 'ethers';
import {prepare,sourceLog,planFee} from './adapter.mjs';
const u=ethers.utils;
function check(ok,label){if(!ok)throw Error(label);}
const word=a=>u.hexZeroPad(u.getAddress(a),32).toLowerCase();
export function parse(message){
  check(typeof message==='string'&&/^0x(?:[0-9a-fA-F]{2})+$/.test(message),'Malformed hex');
  const data=u.arrayify(message),hex=(a,b)=>u.hexlify(data.slice(a,b));
  const uint=(a,b)=>BigInt(hex(a,b));
  check(data.length>148&&uint(0,4)===1n&&uint(12,44)!==0n,'Invalid v2 header');
  return {source:uint(4,8),destination:uint(8,12),nonce:hex(12,44),sender:hex(44,76),
    recipient:hex(76,108),caller:hex(108,140),minimum:uint(140,144),executed:uint(144,148),
    body:hex(148),hash:u.keccak256(data)};
}
export function burn(body){
  check(u.hexDataLength(body)>=228,'Short burn');
  const part=(a,b)=>u.hexDataSlice(body,a,b),n=i=>BigInt(part(i,i+32));
  check(BigInt(part(0,4))===1n,'Invalid burn version');
  return {token:part(4,36),mint:part(36,68),gross:n(68),sender:part(100,132),max:n(132),
    charged:n(164),expiry:n(196),hook:part(228)};
}
// Source transaction and event coordinates come from the independently finalized
// source receipt. They are not fields of the Circle message.
export async function inspect({prepared,receipt,blockHash,chain,message,route,block,readNonce}){
  const {order:o,domain:d}=prepared;
  const current=prepare(o,d.chainId,d.verifyingContract);
  check(current.digest===prepared.digest&&current.operation===prepared.operation,'Stale order');
  sourceLog(o,receipt,blockHash,chain);
  const h=parse(message),vault=word(d.verifyingContract);
  check(BigInt(route.chain)===BigInt(chain)&&BigInt(route.destination)===BigInt(d.chainId)&&
    BigInt(route.version)===BigInt(o.routeVersion)&&Number(route.version)>0&&
    h.source===BigInt(route.domain)&&h.source===BigInt(o.source)&&h.destination===26n&&
    h.nonce===o.circleNonce.toLowerCase()&&h.sender===word(o.emitter)&&h.sender===word(route.sender)&&
    word(o.asset)===word(route.asset)&&word(o.sourceToken)===word(route.token)&&
    h.recipient===word(route.recipient),'Wrong route or nonce');
  check(h.minimum===BigInt(o.finality)&&(h.minimum===2000n||h.minimum===1000n&&route.fast===true)&&
    (h.executed===2000n||h.executed===1000n&&h.minimum===1000n),'Finality');
  check(typeof block==='bigint'&&block>0n,'Pin a destination block');
  let expired=false,received=BigInt(o.gross);
  if(route.type==='USDC'){
    const b=burn(h.body);
    check(h.caller===vault&&b.mint===vault&&b.sender===word(o.sourceSender)&&b.token===word(o.sourceToken)
      &&b.hook===o.id.toLowerCase()&&b.max===BigInt(o.maxFee)&&b.charged<=b.max&&b.gross===BigInt(o.burnAmount)
      &&b.gross>=received&&b.max<=received/10n&&b.gross-received<=b.max,'Burn terms');
    expired=b.expiry!==0n&&b.expiry<=block;
    received=b.gross-b.charged;
  }else{
    check(route.type==='CCTPx'&&(h.caller===vault||h.caller===ethers.constants.HashZero)&&
      u.keccak256(h.body)===o.payloadHash.toLowerCase()&&BigInt(o.maxFee)===0n&&
      BigInt(o.burnAmount)===received,'Service payload');
  }
  const key=u.keccak256(u.defaultAbiCoder.encode(['uint256','address','bytes32'],[d.chainId,route.transmitter,h.nonce]));
  const result={key,operation:current.operation,nonce:h.nonce,messageHash:h.hash,received};
  let used;
  try{used=String(await readNonce(route.transmitter,h.nonce,block));}
  catch{return {...result,next:'retry-read'};}
  check(['0','1'].includes(used),'Uncertain nonce response');
  return {...result,next:used==='1'?'reconcile-receipt':expired?'reattest':'check-binding-and-attestation'};
}
export function nonceReader(provider,chainId){
  return async (target,nonce,block)=>{
    check((await provider.getNetwork()).chainId===chainId,'RPC chain');
    const contract=new ethers.Contract(target,['function usedNonces(bytes32) view returns(uint256)'],provider);
    return contract.usedNonces(nonce,{blockTag:u.hexValue(block)});
  };
}
// reserveOnce must be a durable atomic uniqueness check shared by all apps and
// collectors. operation is a canonical invoice/event identity, never a retry ID.
export async function reserveFee(terms,reserveOnce){
  const result=planFee(terms);
  check(await reserveOnce(terms.operation.toLowerCase(),result)===true,'Charge reserved or uncertain');
  return result;
}
