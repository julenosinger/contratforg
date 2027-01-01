// Offline reference for an authenticated observer and a drained custody cutover.
// No provider writes. A custody checkpoint cannot authorize a token transfer.
import {ethers} from 'ethers';
import {monitor,consolidate} from './continuity.mjs';
const u=ethers.utils;
function requireThat(ok,reason){if(!ok)throw Error(reason);}
function digest(x){requireThat(u.isHexString(x,32)&&BigInt(x)>0n,'Missing digest');return x.toLowerCase();}
const canonical=x=>{
  if(Array.isArray(x))return x.map(canonical);
  if(x&&typeof x==='object')return Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]));
  if(typeof x==='number')requireThat(Number.isSafeInteger(x),'Unsafe integer');
  requireThat(['number','string','boolean','bigint'].includes(typeof x),'Incomplete data');
  return typeof x==='bigint'?String(x):x;
};
const commit=(name,x)=>u.id(JSON.stringify(['ContractForge 4.7',name,canonical(x)]));
export function approval(spec){
  const {chain,vault,version,identity,dependencies,approved,verifiers,quorum,evidence,lanes}=spec;
  requireThat(Number.isSafeInteger(version)&&version>0&&lanes?.length,'Invalid dependency manifest');
  return commit('manifest',{chain,vault,version,identity,dependencies,manifest:digest(approved.manifest),
    verifiers,quorum,evidence:evidence.address,lanes});
}
// The governance review stored in Evidence is the versioned manifest hash.
// Each independently signed observation additionally pins height, expiry and anchor.
export async function watch(db,spec){
  db.exec(`CREATE TABLE IF NOT EXISTS observations(
    seq INTEGER PRIMARY KEY, scope TEXT NOT NULL, version INTEGER NOT NULL, height INTEGER NOT NULL,
    header TEXT, review TEXT, accepted INTEGER, incident TEXT, entry TEXT, link TEXT UNIQUE);
    CREATE INDEX IF NOT EXISTS obs_scope ON observations(scope,seq);`);
  const scope=commit('scope',[spec.chain,u.getAddress(spec.vault)]);
  const {block,version,report,provider,secondary}=spec;
  const last=db.prepare('SELECT * FROM observations WHERE scope=? AND accepted=1 ORDER BY seq DESC LIMIT 1').get(scope);
  const tip=()=>db.prepare('SELECT link FROM observations WHERE scope=? ORDER BY seq DESC LIMIT 1').get(scope)?.link||ethers.constants.HashZero;
  const before=tip();
  let result;
  try{
    requireThat(Number.isSafeInteger(block)&&block>0&&approval(spec)===digest(spec.approved.report),'Unapproved version');
    if(last){
      requireThat(block>=last.height&&version>=last.version&&
        (version>last.version||last.review===spec.approved.report),'Manifest rollback');
      for(const rpc of [provider,secondary]){
        const header=await rpc.getBlock(last.height);
        requireThat(header?.hash===last.header||version>last.version,'Prior finalized checkpoint reorganized');
      }
    }
    result=await monitor({...spec,audit:()=>{}});
  }catch(error){result={allowNew:false,alert:error.message};}
  db.exec('BEGIN IMMEDIATE');
  try{
    if(before!==tip())result={allowNew:false,alert:'Concurrent observation. Refresh.'};
    const entry=JSON.stringify({scope,version,block,report,review:spec.approved.report,result,previous:tip()});
    const link=u.id(entry);
    db.prepare('INSERT INTO observations(scope,version,height,header,review,accepted,incident,entry,link) VALUES(?,?,?,?,?,?,?,?,?)')
      .run(scope,version,block,report?.anchor??null,spec.approved.report,+result.allowNew,result.alert||null,entry,link);
    db.exec('COMMIT');
  }catch(e){db.exec('ROLLBACK');throw e;}
  await spec.audit(result);
  return result;
}
export function inventory(plan){
  const {chain,from,to,block,validUntil,balances,proofs,nonces,open,epoch}=plan;
  requireThat([block,chain,validUntil,epoch].every(n=>Number.isSafeInteger(n)&&n>0)&&
    BigInt(u.getAddress(from))&&BigInt(u.getAddress(to))&&BigInt(from)!==BigInt(to),'Invalid cutover');
  for(const field of ['anchor','oldCode','newCode','policy','journal','roster','claims'])digest(plan[field]);
  for(const list of [proofs,nonces])requireThat(new Set(list.map(digest)).size===list.length,'Duplicate evidence');
  requireThat(Array.isArray(open)&&!open.length&&balances.length>0,'Drain before financial cutover');
  const seen=new Set();
  for(const row of balances){
    const totals=consolidate(row),asset=u.getAddress(row.asset);
    requireThat(row.chain===chain&&!seen.has(asset)&&row.block===block&&totals.pending===0n&&
      !totals.committed&&!totals.unclassified&&!totals.treasuryDust&&!totals.vaultDust,'Reconcile or retain old custody');
    seen.add(asset);
  }
  return commit('drained custody inventory',plan);
}
export function validateCutover(plan,{governed,independent,signatures,verifiers,quorum,now}){
  const key=inventory(plan);
  requireThat(key===digest(governed)&&key===inventory(independent)&&Number.isSafeInteger(now)&&
    plan.validUntil>now&&plan.validUntil-now<=3600,'Unconfirmed or stale inventory');
  const members=new Set(verifiers.map(x=>u.getAddress(x)));
  requireThat(Number.isInteger(quorum)&&quorum>=2&&quorum<=members.size&&members.size<=8&&
    members.size===verifiers.length&&signatures.length===quorum,'Invalid quorum');
  for(const sig of signatures)requireThat(members.delete(u.verifyMessage(u.arrayify(key),sig)),'Invalid attestor');
  return key;
}
