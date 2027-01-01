import {DatabaseSync} from 'node:sqlite';
import {Worker,isMainThread,workerData,parentPort} from 'node:worker_threads';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {addr} from '../treasury-config.mjs';
import {economicId} from './integration44.mjs';
const {id,arrayify}=ethers.utils;
const event={origin:1,originApp:id('origin'),issuer:id('issuer'),originalEvent:id('sale'),index:11,leg:0,
  token:addr(19),reference:id('invoice')};
const root=economicId(event);
const terms={application:id('A'),operation:root,module:id('Invoices'),gross:'1000050',rate:'100',
 limit:'500',ceiling:'500',feeVersion:'1',backendState:'unbilled',payer:addr(2),asset:addr(3),destination:5042};
import {coordination} from './coordinator48.mjs';
const route=id('v1');
if(!isMainThread){
 const db=new DatabaseSync(workerData.path);
 db.exec('PRAGMA busy_timeout=5000');
 const c=coordination(db);
 const latch=new Int32Array(workerData.latch);
 parentPort.postMessage('ready');
 Atomics.wait(latch,0,0,10000);
 try{parentPort.postMessage(c.reserve(event,terms,'vault',addr(workerData.collector),route).submit);}
 catch(e){parentPort.postMessage(e.message);}
 db.close();
}else{
 const dir=mkdtempSync(tmpdir()+'/t48-'),path=dir+'/financial.sqlite';
 const latch=new SharedArrayBuffer(4);
 let db=new DatabaseSync(path);
 coordination(db);
 db.close();
 const workers=[51,52,51,52].map(collector=>new Worker(new URL(import.meta.url),{workerData:{path,collector,latch}}));
 const ready=await Promise.all(workers.map(w=>once(w,'message')));
 assert(ready.every(([r])=>r==='ready'));
 const done=workers.map(w=>once(w,'message'));
 Atomics.store(new Int32Array(latch),0,1);
 Atomics.notify(new Int32Array(latch),0);
 const results=(await Promise.all(done)).flat();
 assert.equal(results.filter(x=>x===true).length,1);
 assert.equal(results.filter(x=>x===false).length,1);
 assert.equal(results.filter(x=>x==='Changed collection path').length,2);
 db=new DatabaseSync(path);
 const c=coordination(db),collector=db.prepare('SELECT collector FROM participant').get().collector;
 const history=[{...event,index:12}];
 const reviewed=rows=>id(JSON.stringify(rows));
 assert.throws(()=>c.migrate([event],reviewed([event])),/dispatched/);
 assert.throws(()=>c.migrate(history,id('wrong')),/inventory/);
 c.migrate(history,reviewed(history));
 const attempt=e=>c.reserve(e,{...terms,operation:economicId(e)},'vault',collector,route);
 assert.throws(()=>attempt({...history[0],issuer:id('other')}),/Imported/);
 assert.throws(()=>c.reserve(event,terms,'vault',collector,id('v2')),/path/);
 assert.throws(()=>c.reserve(event,{...terms,destination:1},'vault',collector,route),/path/);
 assert.throws(()=>c.reserve(event,{...terms,application:id('B')},'vault',collector,route),/Conflicting/);
 assert.throws(()=>c.reserve(event,terms,'backend',collector,route),/Conflicting/);
 const phase={...event,leg:1};
 db.exec("CREATE TRIGGER crash BEFORE INSERT ON dispatch BEGIN SELECT RAISE(ABORT,'crash'); END");
 assert.throws(()=>attempt(phase),/crash/);
 assert.throws(()=>c.migrate([phase],reviewed([phase])),/dispatched/);
 assert.equal(db.prepare('SELECT COUNT(*) n FROM obligations').get().n,1);
 db.exec('DROP TRIGGER crash');
 assert.throws(()=>c.reserve(phase,{...terms,gross:'1000051',operation:economicId(phase)},'vault',collector,route),/Conflicting/);
 assert(attempt(phase).submit);
 const {ledger}=c;
 ledger.record(root,'vault','received','2000',id('receipt1'));
 assert.throws(()=>ledger.record(root,'vault','received','1000',id('receipt1')));
 assert.throws(()=>ledger.record(root,'vault','withdrawn','2001',id('receipt2')));
 const paid=ledger.record(root,'vault','received','8000',id('receipt2'));
 assert.equal(paid.received,paid.due);
 assert(!attempt(event).submit);
 db.close();
 rmSync(dir,{recursive:true});
 console.log('PASS four concurrent claims, restart, conflicting collectors, routes, outage, frozen migration and partial receipts');
}
