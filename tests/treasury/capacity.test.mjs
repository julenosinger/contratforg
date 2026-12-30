// Run once per native compiler. T41_GENERATOR can point at an unmodified T4.1 checkout.
import {execFileSync} from 'node:child_process';
import {real,gov,config,addr,source,oz} from '../treasury-config.mjs';
import {units,arcUnits} from '../../contractforge-deploy/treasury-t1/generator.js';
import {planChange} from '../../contractforge-deploy/treasury-t1/planning.js';
import {routes} from '../../contractforge-deploy/treasury-t1/routes.js';
import {ethers} from 'ethers';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const legacy=new ethers.utils.Interface(JSON.parse(fs.readFileSync(new URL('../fixtures/treasury-abi.json',import.meta.url))));
const wide={capacity:'unlimited'};
const max=(1n<<256n)-1n;
const format=(n,d)=>ethers.utils.formatUnits(n,d);
for(const d of [6,8,18,36]){
  assert.equal(units(format(max,d),d,true),max);
  assert.throws(()=>units(format(max+1n,d),d,true));
  assert.throws(()=>units(format(1n<<128n,d),d));
}
assert.deepEqual(arcUnits(max),{units:max/10n**12n,dust:max%10n**12n});
assert.throws(()=>source({...gov,capacity:'unknown'}));
assert.throws(()=>source({...gov,...wide,max:'0'}));
const token=real.tokens.split('\n')[0];
assert.throws(()=>source({...real,...wide,tokens:token+' 5000 5000'}));
const widePlan=planChange(5042,0,'1',0,format(max,6),false,true);
assert.equal(widePlan.cap,max.toString());
assert.equal(widePlan.steps.at(-1).data.slice(0,10),ethers.utils.id('configureRoute(uint32,address,uint32,uint256,uint8,bool)').slice(0,10));
assert.throws(()=>planChange(5042,0,'1',0,format(max,6),false));
const original=process.env.T41_GENERATOR?await import(process.env.T41_GENERATOR):null;
const compiler=process.env.TREASURY_SOLC||'solc';
function check(c){
  const code=source(c);
  assert.equal(code,source({...c,capacity:'fixed'}));
  if(original)assert(code===original.generate(c,oz).code,'Fixed source differs from T4.1');
  const w={...c,...wide};
  const content=source(w);
  assert.equal(content,source(w));
  assert(content.includes('UNLIMITED_STRUCTURAL_CAPACITY=true'));
  assert(!content.includes('type(uint128).max'));
  const input={language:'Solidity',sources:{'Wide.sol':{content}},settings:{optimizer:{enabled:true,runs:200},
    outputSelection:{'*':{'*':['abi','storageLayout','evm.bytecode.object','evm.deployedBytecode.object']}}}};
  const out=JSON.parse(execFileSync(compiler,['--standard-json'],{input:JSON.stringify(input),encoding:'utf8',maxBuffer:12000000}));
  for(const e of out.errors||[])if(e.severity==='error')throw Error(e.formattedMessage);
  const result=out.contracts['Wide.sol'];
  for(const [name,a] of Object.entries(result)){
    const runtime=a.evm.deployedBytecode.object.length/2;
    if(runtime<1000)continue;
    const init=a.evm.bytecode.object.length/2;
    assert(runtime<=24576 && init+32*(c.linked&&name===c.name?1:0)<=49152,name+' size');
    console.log(name,c.chain,c.assets?.length||0,c.domains?.length||0,init,runtime);
  }
  const main=result[c.name];
  assert(!Object.values(main.storageLayout.types).some(t=>t.label.includes('uint128')));
  if(c.kind==='governance')return;
  const policy=Object.values(main.storageLayout.types).find(t=>t.label.endsWith('.Policy')&&t.members);
  assert.deepEqual(policy.members.map(m=>[m.slot,m.offset]),[['0',0],['0',1],['0',2],['0',3],['0',4],['1',0]]);
  assert.equal(policy.numberOfBytes,'352');
  const actual=new ethers.utils.Interface(main.abi);
  for(const item of legacy.fragments){
    const event=item.type==='event',key=item.format();
    const f=event?actual.getEvent(key):actual.getFunction(key);
    assert.equal(f.format(),key);
    assert.equal(f.stateMutability,item.stateMutability);
    assert.deepEqual(f.outputs?.map(i=>i.type),item.outputs?.map(i=>i.type));
    assert.deepEqual(f.inputs.map(i=>!!i.indexed),item.inputs.map(i=>!!i.indexed));
  }
  assert.equal(legacy.fragments.length,43);
}
for(const chain of [5042,5042002]){
  const v=config(chain);
  check({...real,chain,tokens:chain===5042?real.tokens:''});
  check({...v,rolling:true});
  const assets=v.assets.concat(Array.from({length:5},(_,i)=>({...v.assets[1],token:addr(50+i),symbol:'Asset'+i})));
  const verifiers=[v.verifiers,...Array.from({length:5},(_,i)=>addr(100+i))].join('\n');
  const distinct=assets.map((a,i)=>({...a,fees:Object.fromEntries(Object.entries(a.fees).map(([k,b])=>[k,b+i]))}));
  const stress={...v,assets:distinct,verifiers,rolling:true,emitters:'',domains:routes(chain).map(r=>r.domain)};
  check(stress);
  const fixed=JSON.parse(execFileSync(compiler,['--optimize','--combined-json','bin,bin-runtime','-'],{input:source(stress),encoding:'utf8',maxBuffer:12000000}));
  for(const [k,x] of Object.entries(fixed.contracts))if(x.bin.length>2000){
    const init=x.bin.length/2+(k.endsWith(':'+v.name)?32:0);
    assert(init<=49152&&x['bin-runtime'].length/2<=24576,k+' stress size');
    console.log('Fixed stress',chain,k,init,x['bin-runtime'].length/2);
  }
  check({...v,assets,domains:routes(chain).map(r=>r.domain),fastDomains:routes(chain).filter(r=>r.fast).map(r=>r.domain)});
}
const bound=format(max,18);
assert(source({...gov,...wide,max:bound,daily:bound}).includes(max.toString()));
const base=config();
const upper=format(max,6);
const huge={...base,...wide,routeCap:upper,assets:[{...base.assets[0],withdrawal:upper,daily:upper,exposure:upper,maxPayment:upper,maxPending:upper,dailyPayments:upper}]};
assert(source(huge).includes(max.toString()));
assert.throws(()=>source({...huge,assets:[{...huge.assets[0],withdrawal:'0'}]}));
console.log('PASS capacity, planning, layout, sizes and 43 ABI entries',original?'with T4.1 source comparison':'');
