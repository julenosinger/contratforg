import {execFileSync} from 'node:child_process';
import {real,gov,config,addr,source} from './treasury-config.mjs';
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
  const payload=JSON.stringify(input);
  const out=JSON.parse(process.env.TREASURY_SOLC ?
    execFileSync(process.env.TREASURY_SOLC,['--standard-json'],{input:payload,encoding:'utf8',maxBuffer:10_000_000}) :
    solc.compile(payload));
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
for(const c of [{...v,quorum:1},{...v,verifiers:v.Operator+'\n'+v.Guardian},{...real,hardDaily:'1'},{...real,max:'0.0000000000000000001'},{...real,tokens:v.assets[0].token+' 6 20 30'},{...v,domains:[]},{...v,domains:[0,0]},{...v,domains:[4]},{...v,policyDelay:3599},
  {...gov,routes:addr(18)+' 0x095ea7b3'},{...gov,routes:addr(18)+' 0x12345678'},{...gov,guardian:addr(1)},
  {...gov,threshold:4},{...gov,signers:gov.signers+'\n'+addr(1)},{...gov,delay:3600},{...gov,confirmed:false},
  {...v,cap:100},{...v,name:'Foo {}'},{...v,Admin:v.Operator},{...v,assets:v.assets.concat(v.assets[0])},
  ...[{token:addr(1)},{native:true},{decimals:18},{single:'0'},{minimum:'30'},{daily:'0'},{maxPayment:'75'},{fees:{'//':1}}].map(x=>({...v,assets:[{...v.assets[0],...x}]}))])assert.throws(()=>source(c));
for(const n of [0n,1n,10n**12n-1n,10n**12n,10n**18n,2n**256n-1n]){
  const {units,dust}=arcUnits(n);
  assert.equal(units*10n**12n+dust,n);
  assert(dust<10n**12n);
}
assert.deepEqual(arcUnits('1234567890123456789'),{units:1234567n,dust:890123456789n});
assert.equal(units('99000000000.000001',6),99000000000000001n);
assert.throws(()=>units('0.0000001',6));
const custom={...v.assets[0],token:addr(12),symbol:'USDx'};
for(const c of [gov,real,{...gov,rolling:true,name:"Rolling"},v,config(5042002),{...gov,chain:1,tokens:addr(12)+' 100 1000',routes:addr(15)+' 0x8456cb59'},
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

for(const chain of [5042,5042002]){
  const preset=config(chain);
  assert.equal(source(preset),source({...preset,domains:[7,6,3,2,1,0]}));
  for(const d of preset.domains){
    const only=source({...preset,domains:[d]});
    assert(only.includes('registry.seed('+(1n<<BigInt(d))+',0,'));
    assert.equal(only.split('registry.seed(').length,2);
  }
  const a=compile(preset);
  const b=compile(preset);
  assert.deepEqual(a,b);
  console.log('Reproducible creation hash',chain,ethers.utils.keccak256('0x'+a.evm.bytecode.object));
}
