// Reproduce the Slither inputs without embedding private exports. Use a fresh OUT.
import {config,real,source} from '../treasury-config.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const {OUT}=process.env;
if(!OUT||!path.isAbsolute(OUT))throw Error('Choose an absolute output directory outside the repository');
const v=config();
const profiles={A:real,V:v,W:{...v,cctp:false},N:{...v,chain:1,cctp:false,
  assets:[{...v.assets[0],native:true,decimals:18,symbol:'ETH'}]}};
for(const capacity of ['fixed','unlimited']){
  const dir=path.join(OUT,capacity);
  fs.mkdirSync(dir,{recursive:true});
  for(const [name,c] of Object.entries(profiles)){
    const file=path.join(dir,name+'.sol');
    fs.writeFileSync(file,source({...c,capacity}),{flag:'wx'});
    try{
      execFileSync('slither',[file,'--solc',process.env.TREASURY_SOLC||'solc','--solc-args=--optimize','--json',file+'.json'],{stdio:'inherit'});
    }catch(error){
      // Slither exits nonzero for detector matches. Keep all of them and fail on analysis errors.
      const report=JSON.parse(fs.readFileSync(file+'.json'));
      if(!report.success||!report.results.detectors?.length)throw error;
    }
  }
}
