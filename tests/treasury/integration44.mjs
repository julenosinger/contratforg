// Offline integration reference. No wallet, network access or transaction retry.
import {ethers} from 'ethers';
import {prepare,sourceLog,relayPlan,planFee} from './adapter.mjs';
const u=ethers.utils;
function uint(x){
  if(typeof x==='number'&&!Number.isSafeInteger(x))throw Error('Unsafe integer');
  if(!/^(0|[1-9]\d{0,77})$/.test(String(x))||BigInt(x)>=1n<<256n)throw Error('Invalid unsigned integer');
  return BigInt(x);
}
// Identity assigned ONCE by the authoritative origin. Consumers must never derive
// a new identity from the relay transaction, fee module or destination chain.
export function economicId({issuer,origin,originalEvent,index,leg}){
  if(!uint(origin)||!u.isHexString(originalEvent,32)||!BigInt(originalEvent)||
    !u.isHexString(issuer,32)||!BigInt(issuer))throw Error('Unverified origin');
  return u.keccak256(u.defaultAbiCoder.encode(
    ['bytes32','bytes32','uint256','bytes32','uint256','uint256'],
    [u.id('ContractForge economic event v1'),issuer,origin,originalEvent,uint(index),uint(leg)]));
}
// SQLite reference. All collectors must use one consistent writer. A timeout
// leaves the reservation pending for reconciliation, never eligible for rebilling.
export function reserveEconomicFee(db,event,terms){
  const operation=economicId(event);
  if(terms.operation!==operation)throw Error('Different economic operation');
  const plan=planFee(terms);
  const fingerprint=u.id(JSON.stringify([terms.application,terms.module,uint(terms.destination).toString(),
    u.getAddress(terms.asset),u.getAddress(terms.payer),String(terms.gross),plan.version,plan.fee]));
  db.exec("CREATE TABLE IF NOT EXISTS fee_claims (id TEXT PRIMARY KEY, terms TEXT NOT NULL, receipt TEXT UNIQUE)");
  const row=db.prepare("INSERT INTO fee_claims(id,terms) VALUES (?,?) ON CONFLICT(id) DO NOTHING").run(operation,fingerprint);
  if(row.changes!==1)throw Error('Already reserved. Reconcile the existing charge.');
  return {...plan,operation,fingerprint};
}
export function recoverPlan({order,chainId,vault,sourceChain,receipt,blockHash,verified,admin,verifiers,threshold,signatures}){
  sourceLog(order,receipt,blockHash,sourceChain);
  const p=prepare(order,chainId,vault);
  // The verifier's decoded event must independently commit to this beneficiary.
  if(order.operator!==ethers.constants.AddressZero||uint(order.fee)!==0n||
    !uint(order.net)||uint(order.net)!==uint(order.gross)||verified?.final!==true||
    verified.operation!==p.operation||verified.digest!==p.digest||
    verified.beneficiary!==order.beneficiary||verified.token!==order.sourceToken||
    verified.payer!==order.sourceSender||uint(verified.amount)!==(uint(order.burnAmount)||uint(order.gross)))throw Error('Recovery evidence mismatch');
  const [[,,args],,,bind]=relayPlan(p,admin,verifiers,threshold,signatures);
  return [['evidence','recoverOrder',args],...(bind?[bind]:[])];
}
