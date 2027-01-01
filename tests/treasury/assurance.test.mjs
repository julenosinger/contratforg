// Synthetic reports and a loopback-only, unlocked Anvil. Never accepts a remote URL.
import {ethers} from 'ethers';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {once} from 'node:events';
import {spawn,execFileSync} from 'node:child_process';
import {gov,addr,config,source} from '../treasury-config.mjs';
import {observationDigest,deploymentDependencies,routeModule} from '../../contractforge-deploy/treasury-t1/assurance.js';
import {snapshot,monitor,journal,admitCharge} from './continuity.mjs';
import {economicId} from './integration44.mjs';
const u=ethers.utils,zero=ethers.constants.AddressZero;
const keys=[ethers.Wallet.createRandom(),ethers.Wallet.createRandom()];
const dependencies=[{address:addr(6),role:'asset',kind:'implementation',checks:[
  {method:'decimals()',args:[],expected:u.hexZeroPad('0x06',32)},
  {method:'isBlacklisted(address)',args:[addr(2)],expected:ethers.constants.HashZero}
]}];
const anchor=u.id('finalized'),vault=addr(2),auditTrail=[];
const provider={getNetwork:async()=>({chainId:1}),getBlock:async()=>({number:108,hash:anchor}),
 getStorageAt:async(_,slot)=>u.hexZeroPad(BigInt(slot)===BigInt(u.id('eip1967.proxy.implementation'))-1n?addr(8):'0x00',32),
 getCode:async()=>'0x6000',call:async({data})=>u.hexZeroPad(data==='0x313ce567'?'0x06':'0x00',32)};
const {fingerprint:manifest}=await snapshot(provider,1,107,dependencies);
const report={chain:1,vault,anchor,height:107,manifest,validUntil:1300};
report.signatures=await Promise.all(keys.map(k=>k.signMessage(u.arrayify(observationDigest(report)))));
const approved={manifest,report:u.id('governed')};
const evidence={address:addr(9),connect(){return this},vault:async()=>vault,reviews:async()=>approved.report};
const spec={identity:{height:0,hash:anchor},provider,secondary:{...provider},chain:1,vault,approved,block:107,maxLag:2,now:1200,report,
 dependencies,quorum:2,verifiers:keys.map(k=>k.address),evidence,audit:r=>auditTrail.push(r)};
assert((await monitor(spec)).allowNew);
for(const change of [{now:1300},{maxLag:0},{secondary:provider},{chain:2},{vault:addr(1)},
 {report:{...report,signatures:Array(2).fill(report.signatures[0])}},
 {report:{...report,height:106}},{evidence:{...evidence,reviews:async()=>u.id('revoked')}},
 ...[{getCode:async()=>'0x6001'},{getBlock:async()=>({number:108,hash:u.id('reorg')})},
 {call:async()=>u.hexZeroPad('0x06',32)},{getStorageAt:async(_,s)=>BigInt(s)===BigInt(u.id('eip1967.proxy.admin'))-1n?
 u.hexZeroPad(addr(9),32):provider.getStorageAt(_,s)}].map(d=>({secondary:{...provider,...d}}))])
 assert.equal((await monitor({...spec,...change})).allowNew,false);
assert.equal(auditTrail.length,13);
assert.notEqual(routeModule(1,0,1,addr(4)),routeModule(1,0,2,addr(4)));
console.log('PASS detached quorum and dual provider gate, 12 fail-closed cases');
const child=spawn('anvil',['--port','0','--chain-id','1','--host','127.0.0.1'],{stdio:['ignore','pipe','inherit']});
try{
 let log='';
 while(!/Listening on 127\.0\.0\.1:\d+/.test(log))log+=String((await once(child.stdout,'data'))[0]);
 child.stdout.resume();
 const rpc=new ethers.providers.JsonRpcProvider('http://'+log.match(/127\.0\.0\.1:\d+/)[0]);
 rpc.pollingInterval=40;
 assert.match(await rpc.send('web3_clientVersion',[]),/anvil/i);
 const acc=await rpc.listAccounts(),signers=acc.slice(3,6),chain=1,capacity='unlimited';
 const a={...gov,chain,capacity,signers:signers.join('\n')};
 const b={...config(1),Admin:acc[1],capacity,cctp:false,emitters:'',
  assets:[{...config().assets[0],symbol:'ETH',token:'',native:true,decimals:18}]};
 const compile=c=>JSON.parse(execFileSync(process.env.TREASURY_SOLC||'solc',['--optimize','--combined-json','abi,bin,bin-runtime','-'],
  {input:source(c),encoding:'utf8',maxBuffer:3000000})).contracts;
 const A=compile(a)['<stdin>:'+a.name],B=compile(b);
 const deploy=async(x,...args)=>await (await new ethers.ContractFactory(x.abi,'0x'+x.bin,rpc.getSigner(0)).deploy(...args)).deployed();
 const {simulateRuntime}=await import('../../contractforge-deploy/treasury-t1/preflight.js');
 async function checkCreation(x,...args){
   const {data}=new ethers.ContractFactory(x.abi,'0x'+x.bin).getDeployTransaction(...args);
   const gas=await rpc.estimateGas({from:acc[0],data});
   await simulateRuntime(rpc,acc[0],data,gas,u.keccak256('0x'+x['bin-runtime']),u);
   await assert.rejects(simulateRuntime(rpc,acc[0],data,gas,anchor,u),/Simulated runtime/);
 }
 await checkCreation(A);
 const g=await deploy(A);
 const plan={chain,operations:[acc[1]],tokens:[],endpoints:[],parent:{roles:{signers,guardian:a.guardian,threshold:2,delay:60,ttl:3600},hash:u.keccak256('0x'+A['bin-runtime'])}};
 await deploymentDependencies(plan,g.address,rpc);
 await assert.rejects(deploymentDependencies({...plan,operations:signers},g.address,rpc));
 await assert.rejects(deploymentDependencies({...plan,parent:{...plan.parent,hash:anchor}},g.address,rpc));
 await checkCreation(B['<stdin>:'+b.name],g.address);
 console.log('PASS both creation simulations and mismatched runtime rejection');
 const v=await deploy(B['<stdin>:'+b.name],g.address);
 const e=new ethers.Contract(await v.evidence(),B['<stdin>:TreasuryEvidence'].abi,rpc.getSigner(1));
 assert.equal(await e.vault(),v.address); assert.equal(await v.owner(),g.address);
 assert.equal(String(await v.stops()),"63"); await assert.rejects(v.connect(rpc.getSigner(2)).estimateGas.unpause());
 const wait=async tx=>(await tx).wait();
 const k=v.interface.getSighash('unpause');
 for(const [id,action,value] of [[1,6,1],[2,1,0]]){
  await wait(g.connect(rpc.getSigner(3)).propose(action,v.address,zero,value,k));
  for(const n of [3,4])await wait(g.connect(rpc.getSigner(n)).approve(id));
  await rpc.send('evm_increaseTime',[61]);await rpc.send('evm_mine',[]);
  await wait(g.execute(id));
 }
 const db=new DatabaseSync(':memory:'), j=journal(db);
 const event={origin:1,originApp:u.id('shop'),issuer:u.id('issuer'),originalEvent:u.id('economic operation'),index:4,leg:0,token:zero,reference:u.id('ref')};
 const root=economicId(event),app=u.id('A'),mod=u.id('Invoices');
 const terms={application:app,operation:root,module:mod,gross:'1000050',rate:'200',limit:'500',ceiling:'500',
  feeVersion:String(await v.feeVersion()),backendState:'unbilled',payer:acc[2],asset:zero,destination:1,capacity};
 await assert.rejects(admitCharge({...spec,identity:{height:0,hash:u.id('another network')}},j,event,terms,'vault'));
 assert.equal(auditTrail.at(-1).category,'network');
 const row=await admitCharge(spec,j,event,terms,'vault');
 assert(row.submit);assert.throws(()=>j.reserve(event,terms,'backend'));
 const args=[zero,mod,app,root,acc[2],terms.gross];
 const key=await e.callStatic.bill(...args);
 await wait(e.bill(...args));
 await assert.rejects(e.callStatic.bill(zero,u.id('MultiSend'),u.id('B'),root,acc[2],terms.gross));
 assert.equal(String((await e.receipt(key)).due),row.fee);
 const payer=v.connect(rpc.getSigner(2)),pay=[zero,mod,key,row.fee,{value:row.fee}];
 const receipt=await wait(payer.collectFee(...pay));
 assert.equal(String((await e.receipt(key)).received),row.fee);
 assert.equal(String(await rpc.getBalance(v.address)),row.fee);
 j.record(root,'vault','received',row.fee,receipt.transactionHash);
 await assert.rejects(payer.estimateGas.collectFee(...pay));
 assert.equal(String(await rpc.getBalance(v.address)),row.fee);
 assert.equal(j.reserve(event,terms,'vault').submit,false);
 db.close();
 console.log('PASS compiled governance identity, two proposals, service ledger to actual local Vault and duplicate rejection',row.fee,receipt.gasUsed.toString());
 // Independently compare all ten packed policy fields, including the EVM
 // 256-bit shift case and single-byte values beside 32-byte boundaries.
 for(const bytes of [1,2,15,16,17,31,32]){
   const top=(1n<<BigInt(8*bytes))-1n,fmt=x=>u.formatUnits(x,18);
   const limits=[3n,8n,1n,top-1n,top-2n,11n,top-3n,17n,31n,top];
   const fields=['minimum','target','emergency','exposure','maxPending','maxPayment','dailyPayments','single','withdrawal','daily'];
   const asset={...b.assets[0],...Object.fromEntries(fields.map((k,i)=>[k,fmt(limits[i])]))};
   const sample=compile({...b,assets:[asset]});
   const probe=await deploy(sample['<stdin>:'+b.name],g.address);
   const policy=await probe.policy(ethers.constants.AddressZero);
   assert.equal(policy.decimals,18);
   assert(policy.enrolled&&policy.deposit&&policy.withdraw&&policy.fulfill);
   assert.deepEqual(policy.limits.map(String),limits.map(String));
 }
 console.log('PASS deployed policy vectors with 1, 2, 15, 16, 17, 31 and 32 byte unsigned fields');
}finally{child.kill()}

const {watch,approval}=await import('./operations47.mjs');
const obsDB=new DatabaseSync(':memory:');
const watcher={...spec,version:1,lanes:['test'],approved:{...approved}};
watcher.approved.report=approval(watcher);
watcher.evidence={...evidence,reviews:async()=>watcher.approved.report};
assert((await watch(obsDB,watcher)).allowNew);
for(const change of [{version:2},{now:1300},{secondary:{...provider,getBlock:async()=>({hash:u.id('different')})}}])
  assert(!(await watch(obsDB,{...watcher,...change})).allowNew);
assert((await watch(obsDB,watcher)).allowNew);
let link=ethers.constants.HashZero;
for(const row of obsDB.prepare('SELECT * FROM observations ORDER BY seq').all()){
  assert.equal(JSON.parse(row.entry).previous,link);
  assert.equal(row.link,link=u.id(row.entry));
}
assert.equal(obsDB.prepare('SELECT COUNT(*) n FROM observations WHERE accepted=0').get().n,3);
console.log('PASS versioned manifest, durable incident chain, stale observation, recovery and finalized divergence');

const {gate,observationTip}=await import('./coordinator48.mjs');
let anchored=ethers.constants.HashZero;
const witness={read:async()=>anchored,compareAndSwap:async(_,before,next)=>{
  if(anchored!==before)return false;
  anchored=next;return true;
}};
const db48=new DatabaseSync(':memory:');
for(const who of ['relayer','verifier','fee','coordinator','settlement','recovery']){
 const decision=await gate(db48,watcher,who,witness);
 assert.equal(decision.disposition,['settlement','recovery'].includes(who)?'verify-existing-proof':'admit');
}
for(const d of [{now:1300},{secondary:{...provider,getBlock:async()=>{throw Error('outage');}}},
 {report:{...report,signatures:[]}}, {secondary:{...provider,getCode:async()=>'0x6001'}},
 {secondary:{...provider,getStorageAt:async()=>u.hexZeroPad(addr(18),32)}}]){
 assert.equal((await gate(db48,{...watcher,...d},'relayer',witness)).allowNew,false);
 assert.equal(anchored,observationTip(db48,watcher));
}
assert((await gate(db48,watcher,'relayer',witness)).allowNew);
db48.exec('DELETE FROM observations WHERE seq=(SELECT MAX(seq) FROM observations)');
assert.equal((await gate(db48,watcher,'fee',witness)).allowNew,false);
db48.exec('UPDATE observations SET accepted=0 WHERE seq=1');
assert.throws(()=>observationTip(db48,watcher),/Corrupt/);
db48.close();
assert.equal((await gate(db48,watcher,'coordinator',witness)).allowNew,false);
anchored=ethers.constants.HashZero;
const lost=new DatabaseSync(':memory:');
assert(!(await gate(lost,watcher,'fee',{...witness,compareAndSwap:async()=>false})).allowNew);
assert(!(await gate(lost,watcher,'fee',witness)).allowNew);
lost.close();
console.log('PASS six consumer gates, outage, signatures, external tip rollback, storage and CAS failure');

const competing=new DatabaseSync(':memory:');
anchored=ethers.constants.HashZero;
const incident={...watcher,audit:async()=>{await watch(competing,{...watcher,now:1300});}};
assert(!(await gate(competing,incident,'coordinator',witness)).allowNew);
assert.equal(anchored,ethers.constants.HashZero);
competing.close();
console.log('PASS concurrent incident cannot take the place of the checked observation');
