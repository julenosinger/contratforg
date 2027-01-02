// Offline comparison. Point OUT to a private workspace with original/A.sol,
// original/B.sol and the generated pair created by private-fixture.mjs.
import {ethers} from 'ethers';
import fs from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const root=process.env.OUT;
const legacy=new ethers.utils.Interface(JSON.parse(fs.readFileSync(new URL('../fixtures/treasury-abi.json',import.meta.url))));
const abi=(a)=>new ethers.utils.Interface(a);
function contains(current,old){
  for(const f of old.fragments){
    if(!['function','event','error'].includes(f.type))continue;
    const actual=current[{event:'getEvent',function:'getFunction',error:'getError'}[f.type]](f.format());
    assert.equal(f.format(),actual.format());
    assert.equal(f.stateMutability,actual.stateMutability);
    assert.equal(f.anonymous,actual.anonymous);
    assert.deepEqual(f.inputs.map(x=>!!x.indexed),actual.inputs.map(x=>!!x.indexed));
    assert.deepEqual(f.outputs?.map(x=>x.format()),actual.outputs?.map(x=>x.format()));
  }
}
for(const [key,name,count] of [['A','ElligenttTreasury',14],['B','ElligenttTreasuryVaultV2',26]]){
  let before;
  for(const dir of ['original','generated']){
    const sub=join(root,dir);
    const file=dir==='original'?key+'.sol':fs.readdirSync(sub).find(f=>f.startsWith(name+(key==='A'?'5':''))&&f.endsWith('.sol'));
    const src=fs.readFileSync(join(sub,file),'utf8');
    const config=JSON.parse(Buffer.from(src.match(/CF-Treasury-4\.\d (\S+)/)[1],'base64'));
    assert.equal(Object.keys(config).length,count);
    const json=JSON.parse(execFileSync(process.env.TREASURY_SOLC||'solc',['--optimize','--combined-json','abi','-'],{input:src,encoding:'utf8',stdio:['pipe','pipe','ignore']}));
    const contracts=Object.fromEntries(Object.entries(json.contracts).map(([id,c])=>[id.split(':').at(-1),abi(c.abi)]));
    if(key==='B')contains(contracts[name],legacy);
    if(before){
      // Do not print the private values on mismatch.
      const fields=Object.keys(before.config);
      for(const field of fields)assert(JSON.stringify(config[field])===JSON.stringify(before.config[field]),field);
      for(const component of [name,key==='A'?'TreasuryRouteRegistry':'TreasuryEvidence'])
        contains(contracts[component],before.contracts[component]);
      console.log('PASS',key,count,'fields unchanged, previous principal and child ABI preserved',key==='B'?legacy.fragments.length+' reference entries':'');
    }
    before={config,contracts};
  }
}
