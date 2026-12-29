// Optional output for arc_fork.py. This only generates source, never a transaction.
import {source,gov,config} from '../treasury-config.mjs';
import {destination,routes} from '../../contractforge-deploy/treasury-t1/routes.js';
import {execFileSync} from 'node:child_process';
import {writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';

for(const chain of [5042,5042002]){
  const rows=routes(chain),weth=destination(chain).extra.WETH;
  const base=config(chain);
  const assets=base.assets.concat({...base.assets[1],symbol:'WETH',token:weth.token,decimals:18});
  for(const c of [{...gov,chain},{...base,assets,domains:rows.map(x=>x.domain),fastDomains:rows.filter(x=>x.fast).map(x=>x.domain)}]){
    const code=source(process.env.WIDE==='1'?{...c,capacity:'unlimited'}:c);
    const standard={language:'Solidity',sources:{'Expansion.sol':{content:code}},settings:{optimizer:{enabled:true,runs:200},
      outputSelection:{'*':{'*':['evm.bytecode.object','evm.deployedBytecode.object']}}}};
    const result=JSON.parse(execFileSync(process.env.TREASURY_SOLC||'solc',['--standard-json'],{input:JSON.stringify(standard),maxBuffer:8e6}));
    assert(!result.errors?.some(e=>e.severity==='error'));
    for(const [name,artifact] of Object.entries(result.contracts['Expansion.sol'])){
      const init=artifact.evm.bytecode.object.length/2+(c.linked&&c.name===name?32:0);
      const runtime=artifact.evm.deployedBytecode.object.length/2;
      if(runtime>1000)console.log(chain,name,init,runtime);
      assert(init<=49152&&runtime<=24576);
    }
    if(process.env.EXPANDED_OUT){
      mkdirSync(process.env.EXPANDED_OUT,{recursive:true});
      writeFileSync(process.env.EXPANDED_OUT+'/'+c.name+chain+(c.cctp?'C':'')+'.sol',code);
    }
  }
}
