// Reference for independent observers, never a signer. Inputs must come from the
// agreed finalized chain, the monitored asset manifest and a complete event index.
import {ethers} from 'ethers';
const u=ethers.utils, zero=ethers.constants.AddressZero;
const encode=(types,args)=>u.defaultAbiCoder.encode(types,args);
function check(ok,msg){if(!ok)throw Error(msg);}
function word(x){
  check(u.isHexString(x,32)&&BigInt(x)!==0n,'Missing commitment');
  return x.toLowerCase();
}
function uint(n,positive=false){
  check((typeof n!=='number'||Number.isSafeInteger(n))&&/^(0|[1-9][0-9]{0,77})$/.test(String(n))&&
    BigInt(n)<2n**256n&&(!positive||BigInt(n)>0n),'Invalid integer');
  return BigInt(n);
}
function address(x){
  const a=u.getAddress(x);
  check(a!==zero,'Missing actor');
  return a;
}
// Canonical block log index, as used by recoverMint. Native value uses index
// MaxUint256, only for a top-level transfer. Never derive a key from an app ID.
export function receiptIdentity(chain,tx,index){
  return u.keccak256(encode(['uint256','bytes'],[uint(chain,true),encode(['bytes32','uint256'],[word(tx),uint(index)])]));
}
const nativeIndex=(1n<<256n)-1n;
export function directCredit(r){
  const {receipt,transaction,finalized,vault,asset,source,report,expires,epoch,evidence}=r;
  const who=address(source),to=address(vault),token=u.getAddress(asset);
  const chain=uint(r.chain,true),amount=uint(r.amount,true),tx=word(transaction.hash);
  check(who!==to&&uint(transaction.chainId)===chain&&word(receipt.transactionHash)===tx&&
    word(receipt.blockHash)===word(finalized.hash)&&receipt.blockNumber===finalized.number&&
    uint(finalized.height)>=uint(finalized.number)&&receipt.status===1,'Unfinalized or mismatched receipt');
  check(r.classification==='direct-capital'&&r.alreadyAssigned===false&&r.authorizedSender===true&&
    r.reviewedAsset===true&&uint(expires)>uint(r.now),'Unapproved or expired');
  let index=nativeIndex,ordinal=nativeIndex;
  if(token===zero){
    check(address(transaction.to)===to&&address(transaction.from)===who&&transaction.data==='0x'&&
      uint(transaction.value)===amount,'Invalid native payment');
  }else{
    ordinal=uint(r.ordinal);
    const log=receipt.logs[ordinal];
    check(log&&!log.removed&&word(log.blockHash)===word(finalized.hash)&&word(log.transactionHash)===tx&&
      u.getAddress(log.address)===token&&log.topics.length===3&&log.topics[0]===u.id('Transfer(address,address,uint256)')&&
      word(log.topics[1])===u.hexZeroPad(who,32).toLowerCase()&&word(log.topics[2])===u.hexZeroPad(to,32).toLowerCase()&&
      u.isHexString(log.data,32)&&uint(BigInt(log.data))===amount,'Invalid token transfer');
    index=uint(log.logIndex);
    check(index<nativeIndex,'Invalid log index');
  }
  const prefix=encode(['bytes32','uint256','bytes32','bytes32','uint256'],[tx,index,finalized.hash,word(report),expires]);
  const separator=u._TypedDataEncoder.hashDomain({name:'ContractForge Treasury',version:'4',chainId:chain,verifyingContract:to});
  const selector=u.id('attestCredit(address,uint256,bytes)').slice(0,10);
  const digest=u.keccak256(encode(['bytes32','address','uint256','bytes4','address','uint256','bytes32'],
    [separator,address(evidence),uint(epoch,true),selector,token,amount,u.keccak256(prefix)]));
  return {chain,tx,index,ordinal,key:receiptIdentity(chain,tx,index),prefix,digest};
}

// Use a single durable, writable journal across collectors and custody versions.
// Preserve all tombstones on cutover. A contested event is never automatically retried.
export function receiptJournal(db){
  db.exec(`CREATE TABLE IF NOT EXISTS destination_credits (
    identity TEXT PRIMARY KEY NOT NULL, ordinal TEXT UNIQUE NOT NULL,
    circle TEXT UNIQUE, leg TEXT UNIQUE NOT NULL, commitment TEXT NOT NULL,
    state TEXT NOT NULL CHECK(state IN ('held','consumed','contested')), evidence TEXT)`);
  const insert=db.prepare("INSERT INTO destination_credits VALUES(?,?,?,?,?,'held',NULL)");
  function reserve({chain,tx,index,ordinal,nonce,leg,digest}){
    const key=receiptIdentity(chain,tx,index);
    const alt=receiptIdentity(chain,tx,ordinal);
    check((uint(index)===nativeIndex)===(uint(ordinal)===nativeIndex),'Invalid ordinal');
    // One economic leg per actual payment installment. Namespace independent of
    // application, service, relayer, policy epoch, Vault address or route version.
    insert.run(key,alt,nonce==null?null:uint(chain,true)+'/'+word(nonce),word(leg),word(digest));
    return key;
  }
  function finish(key,digest,receipt){
    const r=db.prepare("UPDATE destination_credits SET state='consumed',evidence=? WHERE identity=? AND commitment=? AND state='held'")
      .run(word(receipt),word(key),word(digest));
    check(r.changes===1,'Stale or contested receipt');
  }
  function contest(key,incident){
    const r=db.prepare("UPDATE destination_credits SET state='contested',evidence=COALESCE(evidence,?) WHERE identity=?")
      .run(word(incident),word(key));
    check(r.changes===1,'Missing receipt');
  }
  return {reserve,finish,contest};
}
