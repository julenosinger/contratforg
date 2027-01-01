import {DatabaseSync} from 'node:sqlite';
import {Worker,isMainThread,workerData,parentPort} from 'node:worker_threads';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {addr} from '../treasury-config.mjs';
import {journal} from './continuity.mjs';
import {economicId} from './integration44.mjs';
import {inventory,validateCutover} from './operations47.mjs';
const {id,arrayify}=ethers.utils;
const event={origin:1,originApp:id('origin'),issuer:id('issuer'),originalEvent:id('sale'),index:11,leg:0,
  token:addr(19),reference:id('invoice')};
const root=economicId(event);
const terms={application:id('A'),operation:root,module:id('Invoices'),gross:'1000050',rate:'100',
 limit:'500',ceiling:'500',feeVersion:'1',backendState:'unbilled',payer:addr(2),asset:addr(3),destination:5042};
if(!isMainThread){
  const {path,writer}=workerData,db=new DatabaseSync(path),ledger=journal(db);
  try{parentPort.postMessage(ledger.reserve(event,terms,writer).submit?writer:false);}
  catch(e){assert.match(e.message,/Conflicting/);parentPort.postMessage(false);}
  db.close();
}else{
  const dir=mkdtempSync(tmpdir()+'/cf47-'),path=dir+'/ledger';
  try{
    const winners=(await Promise.all(['vault','backend','backend','vault'].map(async writer=>{
      const w=new Worker(new URL(import.meta.url),{workerData:{path,writer}});
      return (await once(w,'message'))[0];
    }))).filter(Boolean);
    assert.equal(winners.length,1);
    const [writer]=winners;
    const db=new DatabaseSync(path),j=journal(db);
    const alias={...event,issuer:id('alias')};
    assert.throws(()=>j.reserve(alias,{...terms,operation:economicId(alias)},writer),/UNIQUE/);
    assert.equal(db.prepare('SELECT count(*) n FROM obligations').get().n,1);
    assert.equal(j.claim(root,writer).amount,'10000');
    db.close();
    const reopened=new DatabaseSync(path),r=journal(reopened);
    assert.throws(()=>r.claim(root,writer));
    assert(!r.reserve(event,terms,writer).submit);
    r.observe(root,id('tx:log'),id('block'));
    assert.throws(()=>r.record(root,writer,'received',10000,id('tx:log')));
    assert.equal(r.canonical(root,id('block')),'final');
    r.record(root,writer,'received',10000,id('tx:log'));
    assert.equal(r.canonical(root,id('replacement')),'quarantined');
    assert.throws(()=>r.record(root,writer,'withdrawn',1,id('debit')));
    assert.throws(()=>r.claim(root,writer));
    assert.equal(reopened.prepare('SELECT COUNT(*) n FROM delivery_log').get().n,5);
    reopened.close();
    console.log('PASS four concurrent producers, atomic outbox, crash, alias rollback, pre-finality, reorg freeze');
  }finally{rmSync(dir,{recursive:true});}
  const row={chain:1,asset:addr(1),block:45,treasury:7,recognized:7,vault:5,capital:5,locked:0,
    retained:0,revenue:0,escrow:0,surplus:0,floor:0,pending:0};
  const plan={chain:1,from:addr(3),to:addr(4),anchor:id('final'),block:45,balances:[row],proofs:[id('proof')],
    nonces:[id('nonce')],open:[],policy:id('policy'),journal:id('fees'),roster:id('roles'),claims:id('history'),
    oldCode:id('old'),newCode:id('new'),epoch:4,validUntil:1600};
  const keys=[ethers.Wallet.createRandom(),ethers.Wallet.createRandom()];
  const governed=inventory(plan),signatures=await Promise.all(keys.map(k=>k.signMessage(arrayify(governed))));
  const decision={governed,independent:structuredClone(plan),quorum:2,verifiers:keys.map(k=>k.address),now:1200,signatures};
  assert.equal(validateCutover(plan,decision),governed);
  for(const change of [{open:[root]},{proofs:[id('a'),id('a')]},{nonces:[id('b'),id('b')]},{to:plan.from},
    ...['locked','pending','escrow','surplus','retained','revenue'].map(k=>({balances:[{...row,[k]:1}]}))])
    assert.throws(()=>inventory({...plan,...change}));
  for(const change of [{now:1600},{independent:{...plan,epoch:5}},{signatures:[signatures[0],signatures[0]]}])
    assert.throws(()=>validateCutover(plan,{...decision,...change}));
  console.log('PASS drained inventory, independent quorum, divergent history, stale review and pending claims');
}
