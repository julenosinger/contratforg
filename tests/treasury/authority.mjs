// Verify the compiler's actual dispatch tables, not selector strings in a comment.
import {execFileSync} from 'node:child_process';
import {controlMethods} from '../../contractforge-deploy/treasury-t1/methods.js';
import {ethers} from 'ethers';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const folder=process.env.OUT;
const signatures=Object.keys(controlMethods(true));
const current=signatures.filter(s=>s.startsWith('review(')||s.startsWith('setAppFee('));
const historical=signatures.filter(s=>!current.includes(s));
assert.equal(historical.length,39);
for(const dir of ['original','generated']){
  const selected=dir==='original'&&process.env.REFERENCE_VERSION==='4.4'?historical:signatures;
  const methods=new Map();
  let gov;
  for(const f of fs.readdirSync(path.join(folder,dir)).filter(x=>x.endsWith('.sol'))){
    const file=path.join(folder,dir,f);
    const {contracts}=JSON.parse(execFileSync(process.env.TREASURY_SOLC||'solc',['--optimize','--combined-json','hashes,bin-runtime',file],{encoding:'utf8'}));
    for(const [k,c] of Object.entries(contracts)){
      if(!c['bin-runtime'])continue;
      if(k.endsWith(':ElligenttTreasury'))gov=c['bin-runtime'];
      for(const [s,selector] of Object.entries(c.hashes))methods.set(s,selector);
    }
  }
  const selectors=new Set();
  for(const s of selected){
    const value=ethers.utils.id(s).slice(2,10);
    assert.equal(methods.get(s),value,s);
    assert(!selectors.has(value));selectors.add(value);
    if(dir==='generated')assert(gov.includes(value+controlMethods(true)[s].toString(16).padStart(2,'0')),s);
  }
  console.log(dir,'PASS',selected.length,'distinct selectors and target dispatch');
}
