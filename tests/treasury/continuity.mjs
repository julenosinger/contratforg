// Reference control plane. Callers must authenticate inputs and pin the finalized
// block via independent infrastructure before making a release decision. No signer.
import {verifyObservation} from '../../contractforge-deploy/treasury-t1/assurance.js';
import {ethers} from 'ethers';
import {economicId} from './integration44.mjs';
import {planFee} from './adapter.mjs';
const u=ethers.utils;
const hash=(types,args)=>u.keccak256(u.defaultAbiCoder.encode(types,args));
const zero=ethers.constants.AddressZero;
function uint(n){
  if((typeof n==='number'&&!Number.isSafeInteger(n))||!/^(0|[1-9][0-9]{0,77})$/.test(String(n))||BigInt(n)>=2n**256n)
    throw Error('Invalid integer');
  return BigInt(n);
}
function word(x){
  if(!u.isHexString(x,32)||!BigInt(x))throw Error('Missing evidence');
  return x.toLowerCase();
}
function account(a){
  if(u.getAddress(a)===zero)throw Error('Missing address');
  return u.getAddress(a);
}
const slot=k=>u.hexZeroPad(u.hexlify(BigInt(u.id('eip1967.proxy.'+k))-1n),32);
function pointer(w){
  if(!u.isHexString(w,32)||BigInt(w)>=2n**160n)throw Error('Invalid implementation slot');
  return u.getAddress(u.hexDataSlice(w,12));
}
export async function snapshot(provider,chain,block,dependencies){
  if(Number((await provider.getNetwork()).chainId)!==chain||!dependencies.length||!Number.isSafeInteger(block))throw Error('Invalid chain snapshot');
  const anchor=word((await provider.getBlock(block)).hash);
  const code=async address=>{
    const data=await provider.getCode(address,block);
    if(!data||data==='0x')throw Error('Missing dependency code');
    return u.keccak256(data);
  };
  const items=[];
  for(const entry of dependencies){
    const address=account(entry.address);
    const shell=await code(address);
    const lookup=async name=>pointer(await provider.getStorageAt(address,slot(name),block));
    const beacon=await lookup('beacon');
    let implementation=await lookup('implementation');
    if(beacon!==zero&&implementation!==zero)throw Error('Ambiguous proxy');
    if(beacon!==zero)implementation=account(pointer(await provider.call({to:beacon,data:'0x5c60da1b'},block)));
    const kind=beacon!==zero?'beacon':implementation!==zero?'implementation':'direct';
    if(kind!==entry.kind)throw Error('Unexpected proxy classification');
    const admin=await lookup('admin');
    const readings=[];
    for(const check of entry.checks||[]){
      const getters={
        'decimals()':0,'paused()':0,'isBlacklisted(address)':1,'localDomain()':0,'localMinter()':0,
        'resolveTokenManager(bytes32)':1,'resolveTokenAddress(bytes32)':1,'version()':0,
        'getMinFeeAmount(uint256)':1,'signatureThreshold()':0,'owner()':0
      };
      if(!Object.hasOwn(getters,check.method)||getters[check.method]!==check.args.length)throw Error('Unsupported dependency read');
      const iface=new u.Interface(['function '+check.method+' view returns(bytes32)']);
      const data=iface.encodeFunctionData(check.method,check.args);
      const reply=await provider.call({to:address,data},block);
      if(!u.isHexString(reply,32)||reply.toLowerCase()!==check.expected.toLowerCase())throw Error('Dependency changed: '+entry.role+' '+check.method);
      if(['paused()','isBlacklisted(address)'].includes(check.method)&&BigInt(reply)!==0n)
        throw Error('Issuer restriction');
      if(['resolveTokenManager(bytes32)','resolveTokenAddress(bytes32)'].includes(check.method)){
        const target=account(pointer(reply));
        // Pin the resolved contract's own shell and implementation in this snapshot.
        if(target===address||!dependencies.some(dep=>account(dep.address)===target))
          throw Error('Unmonitored dependency');
      }
      readings.push([data,reply.toLowerCase()]);
    }
    items.push([entry.role,address,shell,kind,admin,beacon,beacon===zero?null:await code(beacon),
      implementation,implementation===zero?null:await code(implementation),readings]);
  }
  if(word((await provider.getBlock(block)).hash)!==anchor)throw Error('Reorg');
  items.sort((a,b)=>a[1].localeCompare(b[1],'en'));
  return {chain,block,anchor,items,fingerprint:u.id(JSON.stringify([chain,items]))};
}
export function checkpoint(chain,vault,manifest){
  return hash(['string','uint256','address','bytes32'],['dependencies',chain,account(vault),word(manifest)]);
}
export async function admission({provider,chain,vault,block,dependencies,evidence,approved}){
  try{
    const current=await snapshot(provider,chain,block,dependencies);
    const key=checkpoint(chain,vault,current.fingerprint);
    if(current.fingerprint!==word(approved.manifest)||word(await evidence.reviews(key,{blockTag:block}))!==word(approved.report))
      throw Error('Unapproved dependency');
    return {allowNew:true,current};
  }catch(error){
    // This is a plan for separate guardians, never a claim that a transaction ran.
    return {allowNew:false,reason:error.message,actions:['Treasury.pause','Vault.pause','Vault.respond(7,true,incident)','Isolate affected lanes']};
  }
}
// Enforce two matching finalized reads and authenticated approval in the
// consumer. The returned incident is an instruction for separate guardians.
export async function monitor(spec){
  const {chain,vault,provider,secondary,block,report,approved,dependencies,evidence,audit}=spec;
  let result;
  try{
    if(!secondary||provider===secondary||!dependencies.length||!evidence.address)throw Error('Missing independent observation');
    const digest=verifyObservation(report,spec,u);
    const [a,b]=await Promise.all([provider,secondary].map(async rpc=>{
      if(word((await rpc.getBlock(spec.identity.height))?.hash)!==word(spec.identity.hash) ||
        !Number.isSafeInteger(spec.identity.height)||spec.identity.height<0||spec.identity.height>=block)
        throw Error('Network identity mismatch');
      const head=await rpc.getBlock('finalized');
      if(!head||!Number.isSafeInteger(head.number)||block>head.number||head.number-block>spec.maxLag||
         !Number.isSafeInteger(spec.maxLag)||spec.maxLag<0)throw Error('Stale finality');
      const current=await snapshot(rpc,chain,block,dependencies);
      const key=checkpoint(chain,vault,current.fingerprint);
      const ev=evidence.connect(rpc),tag={blockTag:block};
      if(account(await ev.vault(tag))!==account(vault)||word(await ev.reviews(key,tag))!==word(approved.report))throw Error('Missing governed review');
      if(word((await rpc.getBlock(block)).hash)!==current.anchor)throw Error('Reorg during review');
      return current;
    }));
    if(report.height!==block||report.anchor!==a.anchor||a.anchor!==b.anchor||a.fingerprint!==b.fingerprint||
      report.manifest!==a.fingerprint||a.fingerprint!==word(approved.manifest))throw Error('Fingerprint or network divergence');
    result={allowNew:true,chain,vault,block,manifest:a.fingerprint,digest};
  }catch(error){
    const reason=error.message;
    const category=/finality|Reorg|identity|chain/.test(reason)?'network':
      /Dependency changed|proxy|implementation|code|divergence/.test(reason)?'dependency':
      /review|signatures|observation|checkpoint/.test(reason)?'authorization':'unavailable';
    result={allowNew:false,chain,vault,block,category,alert:reason,lanes:spec.lanes,
      action:'Stop admissions on affected lanes. Review escrow and issuer restrictions separately.'};
  }
  await audit(result);
  return result;
}
// No retry or other writer can turn a failed gate into a bill.
export async function admitCharge(spec,ledger,event,terms,writer){
  const decision=await monitor(spec);
  if(!decision.allowNew||uint(terms.destination)!==BigInt(decision.chain))
    throw Error('Billing admission suspended');
  return ledger.reserve(event,terms,writer);
}
export function handover({chain,vault,owner,next,codeHash,epoch,profile}){
  if(account(owner)===account(next))throw Error('Identical successor');
  return hash(['string','uint256','address','address','address','bytes32','uint256','bytes32'],
    ['handover',chain,account(vault),owner,next,word(codeHash),uint(epoch)+1n,word(profile)]);
}
// Single-writer journal shared across destination pairs, services and deployments.
// Stable deduplication root independent of routing. Any change to immutable terms
// under that root is a conflict, even if sent by a different authorized collector.
export function journal(db){
  db.exec(`PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS dispatch(
      root TEXT PRIMARY KEY, origin TEXT UNIQUE NOT NULL, payload TEXT NOT NULL,
      state TEXT NOT NULL, proof TEXT UNIQUE, anchor TEXT);
    CREATE TABLE IF NOT EXISTS delivery_log(
      seq INTEGER PRIMARY KEY, root TEXT NOT NULL, state TEXT NOT NULL, evidence TEXT, created INTEGER DEFAULT(unixepoch()));
    CREATE TABLE IF NOT EXISTS obligations(
    root TEXT PRIMARY KEY, identity TEXT UNIQUE NOT NULL, due TEXT NOT NULL, version TEXT NOT NULL,
    writer TEXT NOT NULL, asset TEXT NOT NULL, destination TEXT NOT NULL, received TEXT DEFAULT '0',
    refunded TEXT DEFAULT '0', withdrawn TEXT DEFAULT '0');
    CREATE TABLE IF NOT EXISTS movements(proof TEXT PRIMARY KEY, identity TEXT, kind TEXT, amount TEXT);
    CREATE TABLE IF NOT EXISTS delivery(root TEXT PRIMARY KEY, target TEXT NOT NULL, status TEXT NOT NULL);
    CREATE UNIQUE INDEX IF NOT EXISTS delivery_proof ON delivery(status) WHERE status <> 'pending';
    CREATE TABLE IF NOT EXISTS cutover(id INTEGER PRIMARY KEY CHECK(id=1),active TEXT, next TEXT, checkpoint TEXT);`);
  function write(f){
    db.exec('BEGIN IMMEDIATE');
    try{const result=f();db.exec('COMMIT');return result;}
    catch(e){db.exec('ROLLBACK');throw e;}
  }
  const get=root=>db.prepare('SELECT * FROM obligations WHERE root=?').get(root);
  const envelope=root=>db.prepare('SELECT * FROM dispatch WHERE root=?').get(word(root));
  const log=(root,state,evidence=null)=>db.prepare('INSERT INTO delivery_log(root,state,evidence) VALUES(?,?,?)').run(root,state,evidence);
  const routing=()=>db.prepare('SELECT * FROM cutover WHERE id=1').get();
  return {
    // Commit the lease before calling a collector. Lost responses require reconciliation.
    claim(root,writer){
      return write(()=>{
        const job=envelope(root);
        if(job?.state!=='pending'||get(root)?.writer!==writer)throw Error('No pending delivery');
        db.prepare("UPDATE dispatch SET state='sending' WHERE root=?").run(root);
        log(root,'sending');
        return JSON.parse(job.payload);
      });
    },
    observe(root,proof,anchor){
      write(()=>{
        if(envelope(root)?.state!=='sending')throw Error('Unknown submission');
        db.prepare("UPDATE dispatch SET state='mined',proof=?,anchor=? WHERE root=?").run(word(proof),word(anchor),root);
        log(root,'mined',JSON.stringify([proof,anchor]));
      });
    },
    canonical(root,anchor){
      return write(()=>{
        const job=envelope(root);
        if(!['mined','final'].includes(job?.state))throw Error('Not observed');
        const state=job.anchor===word(anchor)?'final':'quarantined';
        db.prepare('UPDATE dispatch SET state=? WHERE root=?').run(state,root);
        log(root,state,anchor);
        return state;
      });
    },
    reserve(event,terms,writer){
      const root=economicId(event);
      if(terms.operation!==root||!['vault','backend'].includes(writer))throw Error('Wrong identity or writer');
      const fee=planFee(terms);
      const identity=hash(['bytes32','bytes32','bytes32','address','address','bytes32','bytes32','address','uint256','uint256','uint256','uint256','string'],
        [root,word(event.originApp),word(event.reference),u.getAddress(event.token),account(terms.payer),
         word(terms.application),word(terms.module),u.getAddress(terms.asset),uint(terms.destination),
         uint(terms.gross),fee.version,uint(terms.rate),writer]);
      return write(()=>{
        const prior=get(root);
        if(prior&&prior.identity!==identity)throw Error('Conflicting charge');
        if(!prior)db.prepare('INSERT INTO obligations(root,identity,due,version,writer,asset,destination) VALUES(?,?,?,?,?,?,?)')
          .run(root,identity,fee.fee,fee.version,writer,u.getAddress(terms.asset),String(terms.destination));
        if(!prior){
          const origin=hash(['uint256','bytes32','uint256','uint256'],[event.origin,event.originalEvent,event.index,event.leg]);
          const payload=JSON.stringify({root,identity,writer,amount:fee.fee,version:fee.version,
            destination:String(terms.destination),asset:terms.asset,payer:terms.payer,application:terms.application,module:terms.module});
          const state=fee.fee==='0'?'zero':'pending';
          db.prepare('INSERT INTO dispatch(root,origin,payload,state) VALUES(?,?,?,?)').run(root,origin,payload,state);
          log(root,state,identity);
        }
        return {root,identity,submit:!prior&&fee.fee!=='0',...fee};
      });
    },
    record(root,writer,kind,n,proof){
      return write(()=>{
        const row=get(root);
        if(!row||writer!==row.writer||!['received','refunded','withdrawn'].includes(kind)||!uint(n))throw Error('Invalid movement');
        const job=envelope(root);
        if(['sending','mined','quarantined'].includes(job?.state))throw Error('Unconfirmed or disputed delivery');
        if(job?.state==='final'&&kind==='received'&&job.proof!==word(proof))throw Error('Mismatched delivery');
        if(job?.state==='pending'){
          if(kind!=='received')throw Error('Missing receipt');
          // Legacy synchronous collectors provide an already finalized proof.
          db.prepare("UPDATE dispatch SET state='direct',proof=? WHERE root=?").run(word(proof),root);
          log(root,'direct',proof);
        }
        row[kind]=String(uint(row[kind])+uint(n));
        if(uint(row.received)>uint(row.due)||uint(row.withdrawn)+uint(row.refunded)>uint(row.received))throw Error('Unfunded movement');
        db.prepare('INSERT INTO movements VALUES(?,?,?,?)').run(word(proof),row.identity,kind,String(n));
        db.prepare('UPDATE obligations SET received=?,withdrawn=?,refunded=? WHERE root=?').run(row.received,row.withdrawn,row.refunded,root);
        return row;
      });
    },
    route(active){db.prepare('INSERT INTO cutover(id,active) VALUES(1,?)').run(word(active));},
    acquire(root,target){
      return write(()=>{
        const r=routing();
        if(r.next||r.active!==word(target))throw Error('Frozen or retired destination');
        db.prepare("INSERT INTO delivery VALUES(?,?,'pending')").run(word(root),target);
      });
    },
    finalize(root,target,receipt){
      if(db.prepare("UPDATE delivery SET status=? WHERE root=? AND target=? AND status='pending'").run(word(receipt),word(root),word(target)).changes!==1)
        throw Error('Unknown or final operation');
    },
    stage(next,checkpoint){
      if(db.prepare('UPDATE cutover SET next=?,checkpoint=? WHERE next IS NULL AND active<>?').run(word(next),word(checkpoint),word(next)).changes!==1)
        throw Error('Invalid cutover');
    },
    cancel(){db.exec('UPDATE cutover SET next=NULL,checkpoint=NULL');},
    activate(checkpoint){
      write(()=>{
        if(db.prepare("SELECT 1 FROM delivery WHERE status='pending'").get())throw Error('Incomplete drain');
        if(db.prepare('UPDATE cutover SET active=next,next=NULL,checkpoint=NULL WHERE checkpoint=? AND next IS NOT NULL').run(word(checkpoint)).changes!==1)
          throw Error('Stale checkpoint');
      });
    }
  };
}
// One asset and one finalized height per row. Outstanding claims are never added to cash.
export function consolidate(row){
  const arc=[5042,5042002].includes(row.chain)&&u.getAddress(row.asset)==='0x3600000000000000000000000000000000000000';
  const scale=arc?10n**12n:1n;
  const [total,recognized,vault,capital,locked,retained,revenue,escrow,surplus,floor,pending]=
    ['treasury','recognized','vault','capital','locked','retained','revenue','escrow','surplus','floor','pending'].map(k=>uint(row[k]));
  if(arc&&(uint(row.treasuryMirror)!==total/scale||uint(row.vaultNative)/scale!==vault))throw Error('Arc mirror mismatch');
  const committed=locked+retained+revenue+escrow+surplus;
  if(total<recognized||vault<capital||capital<committed)throw Error('Deficit');
  return {custody:total/scale+vault,recognized:recognized/scale+capital,committed,pending,
    available:capital>committed+floor?capital-committed-floor:0n,revenue,escrow,surplus,
    unclassified:total/scale-recognized/scale+vault-capital,treasuryDust:total%scale,
    vaultDust:arc?uint(row.vaultNative)%scale:0n};
}
