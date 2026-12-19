import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {ethers} from 'ethers';
import {pins} from '../contractforge-deploy/studio/pins.js';
import {sha,standard,artifacts,defaults} from '../contractforge-deploy/studio/project.js';
import {buildInfo,hashCode} from '../contractforge-deploy/studio/deployment.js';
import {Scenario} from '../contractforge-deploy/studio/lab.js';

export const root=fileURLToPath(new URL('../contractforge-deploy/',import.meta.url));
const read=path=>fs.readFileSync(root+path,'utf8');
globalThis.ethers=ethers;
export const files=JSON.parse(read('studio/balanca.json'));
export const oz=JSON.parse(read('studio/openzeppelin-5.4.0.json'));
export const compiler=JSON.parse(read('vendor/MANIFEST.json')).solc30;
export const input=standard(files,defaults(),oz);
export async function build(){
  for(const [name,hash] of [['studio/balanca.json',pins.balanca],['studio/openzeppelin-5.4.0.json',pins.openzeppelin],['vendor/'+compiler.file,compiler.sha256]])
    assert.equal(await sha(read(name)),hash);
  const ctx=vm.createContext({console,WebAssembly,TextDecoder,TextEncoder,atob,btoa,setTimeout,clearTimeout,URL,URLSearchParams});
  ctx.self=ctx;ctx.location={href:'http://localhost/solc-worker.js'};
  vm.runInContext(read('vendor/'+compiler.file),ctx);
  const compile=ctx.Module.cwrap('solidity_compile','string',['string','number','number']);
  const out=JSON.parse(compile(JSON.stringify(input),0,0));
  assert.deepEqual(out.errors?.filter(e=>e.severity==='error')||[],[]);
  const second=JSON.parse(compile(JSON.stringify(input),0,0));
  const all=artifacts(out);
  const native=process.env.SOLC30 && spawnSync(process.env.SOLC30,['--standard-json'],{input:JSON.stringify(input),encoding:'utf8',maxBuffer:30e6});
  if(native)assert.equal(native.status,0,native.stderr);
  const ref=native?JSON.parse(native.stdout):null;
  const info=await buildInfo(input,compiler);
  const trusted={info,revision:pins.commit,contracts:{}};
  for(const name of ['BalancaAMM','ReserveVault','HedgeMandate','Mock']){
    const a=all[name+'.sol:'+name];
    const obj=a.evm.bytecode.object;
    assert.equal(obj,second.contracts[a.file][name].evm.bytecode.object);
    if(ref)assert.equal(obj,ref.contracts[a.file][name].evm.bytecode.object);
    assert.equal(a.deployable,name!=='ReserveVault');
    if(!['ReserveVault','Mock'].includes(name))trusted.contracts[a.id]={abi:a.abi,creation:'0x'+obj,runtime:a.evm.deployedBytecode};
    console.log(name,obj.length/2,hashCode('0x'+obj));
  }
  return {all,trusted};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const {all,trusted}=await build();
  if(process.env.ARTIFACTS)fs.writeFileSync(process.env.ARTIFACTS,JSON.stringify(trusted)+'\n');
  globalThis.window=globalThis;
  vm.runInThisContext(read('lab-evm.js'));
  const scenario=new Scenario();
  const result=await scenario.demo(all);
  console.log(JSON.stringify({info:trusted.info,result,records:scenario.records,trace:scenario.trace},null,2));
  console.log('PASS reproducible build and local integration');
}
