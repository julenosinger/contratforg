// Read only. Optional captured JSON-RPC responses for deterministic replay.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {readCreation} from '../contractforge-deploy/studio/recovery.js';
import {deployPlan,publicStore,manifest,importManifest} from '../contractforge-deploy/studio/deployment.js';
import {build} from './studio-build.mjs';
globalThis.ethers=ethers;
const net={chainIdDec:99801,label:'Elysium Testnet',explorer:'https://elysium.kinetiq.xyz/testnet-explorer'};
const cases=[
 ['0x466f334e87e6a5e08c46d2f2769248a9478c6cc34991f11bd42d4531b6303ae3','0x5a43058c5508e2A9196b28bA0919aC8470d9f4e8',37134427,'380848800000000','0x548d3743ab3ea55c605ea4cd3f7c2b6000ee8817662511f582147d3e18cb2e8b'],
 ['0xe665c4b75b69db165559ee109468440ef9132e3c6f036deec952aba8ade4c56b','0xED3D0b118372155E55A406c35F2faf9F1Fd4e6bC',37135696,'380265900000000','0x9fc5034bcd2822900998a873e1727dfdeb759a80a889b502f83128499e6e2145']
];
const replay=process.env.REPLAY&&JSON.parse(fs.readFileSync(process.env.REPLAY));
let id=0;
async function call(method,params=[]){
 assert.match(method,/^eth_(chainId|call|getCode|getTransactionByHash|getTransactionReceipt|getBlockByNumber)$/);
 const k=JSON.stringify([method,...params]);
 if(replay){assert(Object.hasOwn(replay,k),k);return replay[k];}
 const n=++id;
 const res=await fetch('https://testnet-rpc.elysium.kinetiq.xyz',{method:'POST',redirect:'error',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({method,params,id:n,jsonrpc:'2.0'}),signal:AbortSignal.timeout(30000)});
 assert(res.ok);const result=await res.json();assert.equal(result.id,n);assert(!result.error);
 return result.result;
}
const {all,trusted}=await build(),p={all,meta:trusted.info},rows=[];
for(const [i,[hash,addr,block,fee,runtime]] of cases.entries()){
 const x=await readCreation(call,net,p,i,hash,rows[0]);
 assert.equal(x.status,'Finalized');assert.equal(x.address,addr);assert.equal(x.record.deploymentBlock,block);
 assert.equal(x.record.runtimeBytecodeHash,runtime);assert.equal(x.fee,fee);rows.push(x.record);
 console.log(x.record.contractName,x.address,x.status,x.reason,x.fee);
}
assert.deepEqual(await importManifest(manifest(rows),net,all,p.meta,call),rows);
const wallet=rows[0].wallet,seen=[];
const args={net,wallet,known:()=>rows,artifacts:all,build:p.meta,store:publicStore({getItem:()=>null}),
 steps:rows.map((r,i)=>({alias:i?'hedge':'amm',contract:r.contract,args:i?['$amm',...r.constructorArguments.slice(1)]:r.constructorArguments})),
 active:()=>true,lock:(_,fn)=>fn(),confirm:()=>assert.fail('Unexpected signature'),onRecord:r=>seen.push(r.address),
 call:(m,params)=>m==='eth_accounts'?[wallet]:call(m,params)};
await deployPlan(args);
assert.deepEqual(seen,rows.map(x=>x.address));
console.log('PASS both existing creations, canonical manifest and read-only resume',replay?'replay':'public RPC');
