import {gov,real,config,source} from './treasury-config.mjs';
import {mkdtempSync,writeFileSync,copyFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
const root=mkdtempSync(tmpdir()+'/forge-t1-');
try{
  const c=config();
  writeFileSync(root+'/WideA.sol',source({...gov,name:'WideTreasury',capacity:'unlimited',rolling:true}));
  writeFileSync(root+'/WideB.sol',source({...c,name:'WideVault',capacity:'unlimited',rolling:true,
    assets:c.assets.map(a=>({...a,minimum:'0',target:'0',emergency:'0'}))}));
  copyFileSync(new URL('./treasury/T42.t.sol',import.meta.url),root+'/T42.t.sol');
  writeFileSync(root+'/RV.sol',source({...c,rolling:true,absoluteFee:800,cctp:false,name:'RollingVault',
    assets:c.assets.map(a=>({...a,daily:'80',single:'80',minimum:'0',target:'0',emergency:'0'}))}));
  writeFileSync(root+'/Real.sol',source(real));
  writeFileSync(root+'/Rolling.sol',source({...gov,rolling:true,name:'Rolling'}));
  writeFileSync(root+'/Governance.sol',source(gov));
  writeFileSync(root+'/Vault.sol',source(c));
  writeFileSync(root+'/Funded.sol',source({...c,name:'FundedVault',cctp:false}));
  writeFileSync(root+'/NativeGov.sol',source({...gov,name:'NativeGov',chain:1}));
  writeFileSync(root+'/Native.sol',source({...c,name:'NativeVault',chain:1,cctp:false,
    assets:[{...c.assets[0],native:true,decimals:18,symbol:'ETH'}]}));
  writeFileSync(root+'/foundry.toml','[profile.default]\nsrc="."\ntest="."\noptimizer=true\noptimizer_runs=200\nsolc_version="0.8.24"\n[fuzz]\nruns=2048\n[invariant]\nruns=1024\ndepth=64\nfail_on_revert=true\n');
  copyFileSync(new URL('./treasury/T1.t.sol',import.meta.url),root+'/T1.t.sol');
  const result=spawnSync('forge',['test','--root',root,'-vv'],{cwd:root,stdio:'inherit'});
  process.exitCode=result.status??1;
}finally{rmSync(root,{recursive:true,force:true});}
