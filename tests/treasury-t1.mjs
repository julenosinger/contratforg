import {gov,config,addr,source} from './treasury-config.mjs';
import {units,arcUnits} from '../contractforge-deploy/treasury-t1/generator.js';
import {ethers} from 'ethers';
import fs from 'node:fs';
import solc from 'solc';
import assert from 'node:assert/strict';
const legacy=new ethers.utils.Interface(JSON.parse(fs.readFileSync(new URL('./fixtures/treasury-abi.json',import.meta.url))));
export function compile(c){
  const src=source(c);
  assert.equal(src,source(c));
  const input={language:'Solidity',sources:{'T.sol':{content:src}},settings:{optimizer:{enabled:true,runs:200},outputSelection:{'*':{'*':['abi','evm.bytecode.object','evm.deployedBytecode.object']}}}};
  const out=JSON.parse(solc.compile(JSON.stringify(input)));
  for(const e of out.errors||[])if(e.severity==='error')throw Error(e.formattedMessage);
  const a=out.contracts['T.sol'][c.name];
  const runtime=a.evm.deployedBytecode.object.length/2,init=a.evm.bytecode.object.length/2;
  assert(runtime<=24576&&init<=49120);
  console.log(c.name,c.chain,init,runtime);
  if(c.kind==='vault'&&c.assets.length===3){
    const actual=new ethers.utils.Interface(a.abi);
    for(const item of legacy.fragments){
      const event=item.type==='event',key=item.format();
      const f=event?actual.getEvent(key):actual.getFunction(key);
      assert.equal(f.format(),key);
      assert.equal(f.stateMutability,item.stateMutability);
      assert.deepEqual(f.outputs?.map(i=>i.type),item.outputs?.map(i=>i.type));
      assert.deepEqual(f.inputs.map(i=>!!i.indexed),item.inputs.map(i=>!!i.indexed));
    }
    console.log(legacy.fragments.length,'compatible signatures');
  }
  return a;
}
const v=config();
for(const c of [{...gov,threshold:4},{...gov,signers:gov.signers+'\n'+addr(1)},{...gov,delay:3600},{...gov,confirmed:false},
  {...v,cap:100},{...v,name:'Foo {}'},{...v,Admin:v.Operator},{...v,assets:v.assets.concat(v.assets[0])},
  ...[{token:addr(1)},{native:true},{decimals:18},{single:'0'},{minimum:'30'},{daily:'0'},{maxPayment:'75'},{fees:{'//':1}}].map(x=>({...v,assets:[{...v.assets[0],...x}]}))])assert.throws(()=>source(c));
assert.deepEqual(arcUnits('1234567890123456789'),{units:1234567n,dust:890123456789n});
assert.equal(units('99000000000.000001',6),99000000000000001n);
assert.throws(()=>units('0.0000001',6));
const custom={...v.assets[0],token:addr(12),symbol:'USDx'};
for(const c of [gov,v,config(5042002),{...gov,chain:1,tokens:addr(12)+' 100 1000',routes:addr(15)+' 0x8456cb59'},
 {...v,linked:false,owner:addr(14),cctp:false},{...v,chain:1,assets:[custom,{...custom,native:true,decimals:18,symbol:'ETH'}],cctp:false}]){
  if(process.env.OUT)fs.writeFileSync(process.env.OUT+'/'+c.name+c.chain+(c.cctp?'C':'')+'.sol',source(c));
  compile(c);
}
// Exhaust the supported Arc preset subsets, with and without the USDC adapter.
for(const chain of [5042,5042002]){
  const preset=config(chain);
  for(let mask=1;mask<=7;mask++)for(const cctp of [false,true]){
    if(cctp&&!(mask&1))continue;
    const assets=preset.assets.filter((_,i)=>mask&(1<<i));
    compile({...preset,assets,cctp});
  }
}
