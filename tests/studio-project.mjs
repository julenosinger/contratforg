import assert from 'node:assert/strict';
import {crc32,deflateRawSync} from 'node:zlib';
import solc from 'solc';
import {validate,unzip,github,standard,defaults,foundry,fromStandard,pragmas,diagnostics} from '../contractforge-deploy/studio/project.js';
import {orderAdapter,resolveArgs} from '../contractforge-deploy/studio/deployment.js';
import {probe,tokens,blockPolicy,priceSnapshot} from '../contractforge-deploy/studio/networks.js';
import {oz} from './studio-build.mjs';

function zip(path,content,override={}){
 const bytes=Buffer.from(content),name=Buffer.from(path),packed=deflateRawSync(bytes);
 const a=Buffer.alloc(30),d=Buffer.alloc(46),end=Buffer.alloc(22);
 a.writeUInt32LE(0x04034b50);d.writeUInt32LE(0x02014b50);end.writeUInt32LE(0x06054b50);
 for(const [header,offset] of [[a,0],[d,2]]){
  header.writeUInt16LE(8,8+offset);header.writeUInt32LE(crc32(bytes),14+offset);
  header.writeUInt32LE(packed.length,18+offset);header.writeUInt32LE(override.size??bytes.length,22+offset);
  header.writeUInt16LE(name.length,26+offset);
 }
 if(override.link)d.writeUInt32LE(0xa0000000,38);
 end.writeUInt16LE(1,8);end.writeUInt16LE(1,10);end.writeUInt32LE(d.length+name.length,12);end.writeUInt32LE(a.length+name.length+packed.length,16);
 return Buffer.concat([a,name,packed,d,name,end]);
}
const main='pragma solidity ^0.8.24; import "./Base.sol"; import "@openzeppelin/contracts/utils/ReentrancyGuard.sol"; contract Main is Base, ReentrancyGuard {}';
const files=validate([['src/Main.sol',main],['src/Base.sol','pragma solidity ^0.8.24; abstract contract Base {}']]);
assert.equal(pragmas(files).length,2);
const input=standard(files,defaults(),oz);
assert.deepEqual(standard(fromStandard(input,oz).files,input.settings,oz),input);
const out=JSON.parse(solc.compile(JSON.stringify(input)));
assert.ok(out.contracts['src/Main.sol'].Main.evm.bytecode.object);
assert.equal(input.settings.evmVersion,'paris');assert.equal(input.settings.viaIR,true);
assert.match(solc.version(),/^0\.8\.24/);
assert.throws(()=>standard(files,{...defaults(),remappings:['@open=src/']},oz));
assert.equal(orderAdapter('mixed-v2',['maker',1,2],[3,5,1,100],100).active,false);
assert.equal(orderAdapter('mixed-v2',['maker',1,2],[3,5,1,100],99).active,true);
assert.equal((await unzip(zip('src/Main.sol',main)))['src/Main.sol'],main);
for(const path of ['../a.sol','/a.sol','a/../../a.sol','C:\\a.sol','a%2fb.sol','@foo/a.sol','a/./b.sol','__proto__/a.sol','x//a.sol']){
 assert.throws(()=>validate([[path,main]]));
 await assert.rejects(()=>unzip(zip(path,main)));
}
for(const options of [{size:1},{link:true},{size:500000}])await assert.rejects(()=>unzip(zip('a.sol',main,options)));
assert.throws(()=>validate([['build.js','alert(1)']]));
assert.throws(()=>validate([['a.sol','a'.repeat(262145)]]));
assert.throws(()=>validate([['A.sol',''],['a.sol','']]));
assert.throws(()=>standard({'A.sol':'import "https://invalid/a.sol";'},defaults(),oz));
assert.throws(()=>fromStandard({language:'Solidity',sources:{'evil.sol':{urls:['file:///tmp/x']}}},oz));
const f=foundry({'foundry.toml':'[profile.default]\nsolc_version="0.8.30"\nvia_ir = true\noptimizer_runs = 300\nffi = true\nremappings=["lib/=src/"]'});
assert.equal(f.version,'0.8.30');assert.equal(f.settings.optimizer.runs,300);assert.equal(f.settings.viaIR,true);
assert.equal(f.settings.ffi,undefined);
assert.ok(standard({...files,'X.sol':'import "lib/Base.sol";'},f.settings,oz).sources['src/Base.sol']);
const bad=standard({'x.sol':'pragma solidity ^0.8.24;\ncontract {'},defaults(),oz);
assert.match(diagnostics(bad,JSON.parse(solc.compile(JSON.stringify(bad)))).join(''),/x.sol:2/);
const hash='1'.repeat(40),urls=[];
const repo=await github('julenosinger/BalancaProtocol','feature/test','vault',async(url,options)=>{
 assert.equal(options.credentials,'omit');if(url.includes('?archive='))return new Response(null,{status:502});urls.push(url);
 const results=[{sha:hash,commit:{tree:{sha:hash}}},{truncated:false,tree:[{path:'vault/Ok.sol',mode:'100644',size:main.length,sha:hash,type:'blob'},{path:'vault/install.sh',type:'blob'}]},{sha:hash,encoding:'base64',content:btoa(main)}];
 return Response.json(results[urls.length-1]);
});
const zipped=zip('repo-hash/vault/Main.sol',main);
zipped.writeUInt16LE(hash.length,zipped.length-2);
const snapshot=Buffer.concat([zipped,Buffer.from(hash)]);
assert.equal((await unzip(snapshot,{ref:hash,prefix:'vault/'})).files['Main.sol'],main);
await assert.rejects(()=>unzip(snapshot,{ref:'2'.repeat(40),prefix:'vault/'}));
assert.equal(repo.revision,hash);assert.equal(repo.files['Ok.sol'],main);assert.equal(urls.length,3);
assert.throws(()=>resolveArgs(['$future'],{}));
assert.equal(orderAdapter('stable-v1',['maker',1,2,false]).active,false);
assert.equal(orderAdapter('mixed-v2',['maker',1,2],[3,5,1,100]).feesB,'1');
for(const [chain,t] of Object.entries(tokens)){
 const base=t.wrapped||t.whype||'0x0000000000000000000000000000000000000042';
 const call=async(m,p)=>m==='eth_chainId'?chain:m==='eth_blockNumber'?'0x123':m==='eth_getCode'?'0x1234':'0x'+(p[0].to===base?'12':'06').padStart(64,'0');
 assert.equal((await probe(call,{chainIdDec:Number(chain)},base,t.usdc)).decimals,18);
 await assert.rejects(()=>probe(call,{chainIdDec:chain==='999'?998:999},base,t.usdc));
}
console.log('PASS project inputs, archives, dependency resolution, Solidity 0.8.24, adapters and six-network parity');

const {units}=await import('../contractforge-deploy/studio/wizard.js');
assert.equal(units('0.5',18),'500000000000000000');
assert.equal(units('0.000001',6),'1');
assert.equal(units('9007199254740993.000000000000000001',18),'9007199254740993000000000000000001');
for(const raw of ['-1','1e9','0.0000001','1.2.3'])assert.throws(()=>units(raw,6));
for(const chainIdDec of [998,999]){
 const owner=tokens[chainIdDec].whype;
 for(const mode of [true,false]){
  const calls=[];
  const value=await blockPolicy(async(m)=>{calls.push(m);return m==='eth_usingBigBlocks'?mode:'0x5f5e100';},{chainIdDec},owner);
  assert.equal(value.enabled,mode);
  assert.deepEqual(calls,['eth_usingBigBlocks',mode?'eth_bigBlockGasPrice':'eth_gasPrice']);
 }
}
console.log('PASS decimal conversions and HyperEVM gas class selection');

for(const chainIdDec of [998,999]){
 let attempts=0,delta=100n,orphan=false;
 const id='0x'+chainIdDec.toString(16);
 const rpc=async (method,[param,tag]=[])=>{
  if(method==='eth_chainId')return id;
  if(method==='eth_getBlockByNumber'){
   if(param==='latest'&&++attempts===1)throw Error('RPC rejected eth_getBlockByNumber');
   return {number:'0x15',hash:'0x'+(orphan&&param!=='latest'?'01':'02').repeat(32),timestamp:Math.floor(Date.now()/1000)};
  }
  assert.equal(method,'eth_call');assert.equal(tag,'0x15');
  return '0x'+(param.to.endsWith('807')?10000n:10000n+delta).toString(16).padStart(64,'0');
 };
 const read=()=>priceSnapshot({chainIdDec},rpc,135,2);
 assert.equal((await read()).withinBand,true);assert.equal(attempts,2);
 delta=101n;assert.equal((await read()).withinBand,false);
 delta=-101n;assert.equal((await read()).withinBand,false);
 orphan=true;await assert.rejects(read(),/reorganized/);
}
console.log('PASS public HyperEVM preflight, temporary block error, 1% boundary and canonical read');
