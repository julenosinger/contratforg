// FIXTURES and OUT must point outside the repo. No address output.
import {oz} from '../treasury-config.mjs';
import {migrate} from '../../contractforge-deploy/treasury-t1/migration.js';
async function reference(kind,text){
  if(!text.includes('CF-Treasury-4.'))return legacy(kind,text);
  return {...(await migrate(text,kind,5042,oz)).draft,confirmed:false};
}
import {reference as legacy} from '../../contractforge-deploy/treasury-t1/reference.js';
import {source} from '../treasury-config.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const {FIXTURES,OUT}=process.env;
assert(FIXTURES && OUT && path.isAbsolute(OUT));
fs.mkdirSync(OUT,{recursive:true});
for(const [kind,file] of [['governance','A.sol'],['vault','B.sol']]){
  const input=fs.readFileSync(path.join(FIXTURES,file),'utf8');
  await assert.rejects(reference(kind,input+'x'));
  const c=await reference(kind,input);
  if(kind==='governance')assert.equal(c.signers.split('\n').length,3);
  else{
    assert.equal(new Set([c.Guardian,c.Admin,c.Operator,c.Settlement,c.Depositor,...c.verifiers.split('\n')]).size,c.capacity==='unlimited'?8:7);
    assert.equal(c.domains.length,24);
    assert.equal(c.fastDomains.length,0);
  }
  assert.equal(c.confirmed,false);
  const cfg={...c,confirmed:true};
  if(process.env.WIDE==='1'){
    cfg.capacity='unlimited';
    if(kind==='governance')cfg.tokens=c.tokens.split('\n').map(line=>line.split(/\s+/).slice(0,4).join(' ')).join('\n');
  }
  const result=source(cfg);
  fs.writeFileSync(path.join(OUT,c.name+'5042'+(c.cctp?'C':'')+'.sol'),result);
  if(process.env.COMPARE_T4){
    const {generate}=await import(process.env.COMPARE_T4);
    const {oz}=await import('../treasury-config.mjs');
    const original=generate({...c,confirmed:true},oz).code;
    assert(original.trim()===input.trim(),'Mismatch against original T4 export');
  }
  console.log(kind,'reference loaded and generated');
}
