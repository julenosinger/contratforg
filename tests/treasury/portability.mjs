import {config,gov,addr,oz,source} from '../treasury-config.mjs';
import {archived} from '../../contractforge-deploy/treasury-t1/archived.js';
import {generate} from '../../contractforge-deploy/treasury-t1/generator.js';
import {migrate,seal} from '../../contractforge-deploy/treasury-t1/migration.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const b=config();
let count=0;
for(const [version,build] of Object.entries({...archived,'4.9':generate})){
  for(const capacity of ['fixed','unlimited']){
    if(capacity==='unlimited'&&Number(version)<4.2)continue;
    for(const input of [{...gov,name:'OtherGovernance',tokens:addr(37)+' 8 0.01 1',routes:addr(40)+' 0x8456cb59'},
      {...gov,chain:1,rolling:true},b,{...b,chain:1,name:'AnotherVault',cctp:false,assets:[{...b.assets[0],symbol:'ETH',decimals:18,native:true,token:''}]}]){
      const {kind,chain}=input;
      console.log(version,capacity,kind,chain);
      const c={...input,capacity};
      const {code}=build(c,oz);
      const review={configuration:c,source:ethers.utils.id(code)};
      if(Number(version)>=4.4){review.schemaVersion=version;review.seal=seal(review);}
      const raw=await migrate(code,kind,chain,oz);
      const data=await migrate(JSON.stringify(review),kind,chain,oz);
      const recreate=d=>build({...d,confirmed:true},oz).code;
      assert.equal(recreate(raw.draft)===code,true);
      assert.equal(recreate(data.draft)===code,true);
      assert.equal(data.hash,ethers.utils.id(source({...data.draft,confirmed:true})));
      await assert.rejects(migrate(code+'x',kind,chain,oz));
      await assert.rejects(migrate(code,kind,chain+1,oz));
      review.configuration.name='Tampered';
      await assert.rejects(migrate(JSON.stringify(review),kind,chain,oz));
      count++;
    }
  }
}
if(process.env.FIXTURES)for(const [file,kind] of [['A','governance'],['B','vault']]){
  const code=fs.readFileSync(process.env.FIXTURES+'/'+file+'.sol','utf8');
  const result=await migrate(code,kind,5042,oz);
  assert(['4.3','4.4','4.5','4.6','4.7','4.8'].includes(result.version));
  assert.equal(result.draft.capacity,'unlimited');
  const original=archived[result.version]({...result.draft,confirmed:true},oz).code;
  assert(original.trim()===code.trim());
}
console.log('PASS',count,'source/review pairs with wrong-network and tamper checks');
