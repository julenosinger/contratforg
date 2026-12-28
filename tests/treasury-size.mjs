// Extra size pressure cases. Never suppress code-size diagnostics for a deployment.
import {execFileSync} from 'node:child_process';
import {config,source,addr} from './treasury-config.mjs';
import {routes} from '../contractforge-deploy/treasury-t1/routes.js';
import assert from 'node:assert/strict';
const compile=process.env.TREASURY_SOLC||'solc';
for(const chain of [5042,5042002]){
  const base=config(chain);
  for(const n of [3,8]){
    const custom=Array.from({length:n-3},(_,i)=>({...base.assets[1],token:addr(50+i),symbol:'Asset'+i}));
    for(const domains of [[6],base.domains,routes(chain).map(r=>r.domain)]){
      const c={...base,domains,fastDomains:domains.length>6?routes(chain).filter(r=>r.fast).map(r=>r.domain):[],assets:base.assets.concat(custom)};
      const json={language:'Solidity',sources:{'Size.sol':{content:source(c)}},settings:{
        optimizer:{enabled:true,runs:200},outputSelection:{'*':{'*':['evm.bytecode.object','evm.deployedBytecode.object']}}
      }};
      const result=JSON.parse(execFileSync(compile,['--standard-json'],{input:JSON.stringify(json),encoding:'utf8'}));
      const evm=result.contracts['Size.sol'][c.name].evm;
      const init=evm.bytecode.object.length/2+32;
      const runtime=evm.deployedBytecode.object.length/2;
      console.log({chain,n,routes:domains.length,init,runtime,withinLimits:init<=49152&&runtime<=24576});
      assert(runtime<=24576);
      assert(init<=49152);
    }
  }
}
