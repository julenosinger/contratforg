// Reference integration boundary. No private keys, relaying, broadcasting or RPC writes.
import {ethers} from 'ethers';
import {watch} from './operations47.mjs';
import {journal} from './continuity.mjs';
import {economicId} from './integration44.mjs';
import {prepare,planFee} from './adapter.mjs';
import {parse,burn} from './cctp43.mjs';
const u=ethers.utils,zero=ethers.constants.HashZero;
function check(ok,msg){if(!ok)throw Error(msg);}
const hash=(t,v)=>u.keccak256(u.defaultAbiCoder.encode(t,v));
function word(x){check(u.isHexString(x,32)&&BigInt(x),'Missing evidence');return x.toLowerCase();}

// Caller independently authenticates both source and destination logs, attestation,
// token deltas, historical manifests, beneficiary and unclassified balance.
// This function constructs the exact review subject. It cannot prove any input.
export function recoverySubject({prepared,evidence,epoch,message,pin,receipt,index,report,expires,boundNonce}){
  const {order,domain,types}=prepared;
  check(prepare(order,domain.chainId,domain.verifyingContract).digest===prepared.digest,'Order changed');
  const m=parse(message);
  check(BigInt(order.source)===m.source&&BigInt(order.routeVersion)>0n&&m.destination===26n&&
    [5042,5042002].includes(domain.chainId)&&receipt.status===1&&Number.isSafeInteger(index)&&index>=0,'Wrong receipt');
  const log=receipt.logs.find(x=>x.logIndex===index);
  check(log&&!log.removed&&u.getAddress(log.address)===u.getAddress(order.asset)&&
    log.topics[0]===u.id('Transfer(address,address,uint256)')&&log.topics.length===3&&
    BigInt(log.topics[2])===BigInt(domain.verifyingContract)&&BigInt(log.data)>0n,'Missing receipt transfer');
  check(m.nonce===word(boundNonce??order.circleNonce)&&BigInt(m.sender)===BigInt(order.emitter)&&
    [0n,BigInt(domain.verifyingContract)].includes(BigInt(m.caller))&&
    m.minimum===BigInt(order.finality)&&(m.executed===2000n||(m.minimum===1000n&&m.executed===1000n)),
    'Wrong message binding');
  if(order.payloadHash===zero){
    const x=burn(m.body);
    check(BigInt(x.mint)===BigInt(domain.verifyingContract)&&x.hook===word(order.id)&&
      BigInt(x.token)===BigInt(order.sourceToken)&&BigInt(x.sender)===BigInt(order.sourceSender)&&
      x.max===BigInt(order.maxFee)&&x.charged<=x.max&&x.gross===BigInt(order.burnAmount)&&
      x.gross-x.charged===BigInt(log.data),'Wrong mint');
  }else check(u.keccak256(m.body)===word(order.payloadHash)&&BigInt(log.data)===BigInt(order.gross),'Wrong delivery');
  const prefix=u.defaultAbiCoder.encode(['bytes32','uint256','bytes32','bytes32','uint256'],
    [word(receipt.transactionHash),index,word(receipt.blockHash),word(report),expires]);
  const digest=hash(['bytes32','address','uint256',...types.Order.map(x=>x.type),'bytes32','bytes32','bytes32'],
    [u._TypedDataEncoder.hashDomain(domain),evidence,epoch,...types.Order.map(x=>order[x.name]),m.hash,word(pin),u.keccak256(prefix)]);
  const key=hash(['uint256','bytes'],[domain.chainId,u.hexDataSlice(prefix,0,64)]);
  return {digest,key,prefix,nonce:m.nonce};
}

// The expected tip comes from a separate authenticated, non-rollbackable store.
// Verify chain integrity and compare the materialized columns used by watch().
export function observationTip(db,spec){
  const scope=u.id(JSON.stringify(['ContractForge 4.7','scope',[spec.chain,u.getAddress(spec.vault)]]));
  if(!db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='observations'").get())return zero;
  let tip=zero;
  for(const row of db.prepare('SELECT * FROM observations WHERE scope=? ORDER BY seq').iterate(scope)){
    const e=JSON.parse(row.entry);
    check(e.scope===scope&&e.previous===tip&&u.id(row.entry)===row.link&&row.version===e.version&&
      row.height===e.block&&row.header===(e.report?.anchor??null)&&row.review===e.review&&
      row.accepted===+e.result.allowNew&&row.incident===(e.result.alert??null),'Corrupt checkpoint history');
    tip=row.link;
  }
  return tip;
}
// External tip CAS serializes admission decisions across restart. Any lost response
// freezes new work until the external tip and audit records have been reconciled.
export async function gate(db,spec,participant,anchor){
  const risk=['relayer','verifier','coordinator','fee'];
  check([...risk,'settlement','recovery'].includes(participant),'Unknown actor');
  const scope=[spec.chain,u.getAddress(spec.vault)];
  try{
    const prior=await anchor.read(scope);
    check(prior===observationTip(db,spec),'Checkpoint rollback');
    const result=await watch(db,spec);
    const tip=observationTip(db,spec);
    const latest=JSON.parse(db.prepare('SELECT entry FROM observations WHERE link=?').get(tip).entry);
    check(latest.previous===prior&&JSON.stringify(latest.result)===JSON.stringify(result),'Observer interleaved');
    check(tip!==prior&&await anchor.compareAndSwap(scope,prior,tip),'Anchor not committed');
    check(observationTip(db,spec)===tip,'New incident during admission');
    return {allowNew:risk.includes(participant)&&result.allowNew,
      disposition:result.allowNew?(risk.includes(participant)?'admit':'verify-existing-proof'):'investigate',tip};
  }catch(error){
    await spec.audit({allowNew:false,participant,alert:error.message,action:'Stop new admissions. Preserve existing claims.'});
    return {allowNew:false,disposition:'investigate'};
  }
}

// Single database and authenticated canonical event feed across participating apps.
// Route and collector are pinned separately from the economic root. Migration of
// existing obligations never creates a second delivery. Unknown rows stay frozen.
export function coordination(db){
  const j=journal(db);
  db.exec(`CREATE TABLE IF NOT EXISTS participant(root TEXT PRIMARY KEY, destination TEXT, collector TEXT, route TEXT, terms_hash TEXT NOT NULL, event_key TEXT UNIQUE NOT NULL);
    CREATE TABLE IF NOT EXISTS imported(root TEXT PRIMARY KEY, report TEXT NOT NULL, event_key TEXT UNIQUE NOT NULL);`);
  const tx=f=>{
    db.exec('BEGIN IMMEDIATE');
    try{const out=f();db.exec('COMMIT');return out;}catch(e){db.exec('ROLLBACK');throw e;}
  };
  const origin=e=>hash(['uint256','bytes32','uint256','uint256'],[e.origin,e.originalEvent,e.index,e.leg]);
  const imported=db.prepare('SELECT 1 FROM imported WHERE root=? OR event_key=?');
  return {
    migrate(rows,review){
      check(rows.length>0&&word(review)===u.id(JSON.stringify(rows)),'Wrong reviewed inventory');
      tx(()=>{
        for(const e of rows){
          const root=economicId(e),key=origin(e);
          check(!db.prepare('SELECT 1 FROM dispatch WHERE root=? OR origin=?').get(root,key)&&
            !db.prepare('SELECT 1 FROM participant WHERE root=? OR event_key=?').get(root,key),'Already dispatched');
          db.prepare('INSERT INTO imported VALUES(?,?,?)').run(root,review,key);
        }
      });
    },
    reserve(event,terms,writer,collector,route){
      const root=economicId(event),key=origin(event);
      const target=u.getAddress(collector);
      check(terms.operation===root&&BigInt(target)>0n&&word(route),'Invalid destination');
      check(['vault','backend'].includes(writer),'Wrong writer');
      planFee(terms);
      const termsHash=hash(['bytes32','bytes32','address','string','uint256','uint256','uint256',
        'bytes32','bytes32','address','address','string','uint256','uint256'],
        [word(event.originApp),word(event.reference),u.getAddress(event.token),writer,
        terms.gross,terms.rate,terms.feeVersion,word(terms.application),word(terms.module),
        u.getAddress(terms.payer),u.getAddress(terms.asset),terms.capacity||'fixed',terms.limit,terms.ceiling]);
      // A committed pin without an obligation is safe to retry only with identical terms.
      tx(()=>{
        check(!imported.get(root,key),'Imported history');
        const previous=db.prepare('SELECT * FROM participant WHERE root=?').get(root);
        if(previous){
          check(previous.collector===target&&previous.destination===String(terms.destination)&&
            previous.route===route,'Changed collection path');
          check(previous.terms_hash===termsHash,'Conflicting charge');
        }
        else db.prepare('INSERT INTO participant VALUES(?,?,?,?,?,?)').run(root,String(terms.destination),target,route,termsHash,key);
      });
      return j.reserve(event,terms,writer);
    },
    ledger:j
  };
}
