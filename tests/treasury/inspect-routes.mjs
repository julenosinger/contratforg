// Optional live, read-only directory and code checks. No credentials, account or wallet.
// Run from tests with Node 22+, curl and ethers v5. A missing response is a failure.
import {routes,destination,service,pairs} from '../../contractforge-deploy/treasury-t1/routes.js';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {ethers} from 'ethers';
import assert from 'node:assert/strict';
const u=ethers.utils;
async function inspect(env,row){
  const calls=[];
  function request(method,...params){
    calls.push({jsonrpc:'2.0',id:calls.length+1,method,params});
    return calls.length;
  }
  function code(token){return request('eth_getCode',token,'latest');}
  function read(to,sig,arg=''){return request('eth_call',{to,data:u.id(sig).slice(0,10)+arg.slice(2)},'latest');}
  const chain=request('eth_chainId'),block=request('eth_blockNumber');
  const official=records[env+'-'+row.domain];
  assert.equal(official.TokenMessengerV2.toLowerCase(),row.messenger.toLowerCase());
  assert.equal(official.MessageTransmitterV2.toLowerCase(),row.transmitter.toLowerCase());
  const contracts=[row.token,row.messenger,row.transmitter,official.TokenMinterV2].map(code);
  const minter=read(row.messenger,'localMinter()');
  const decimals=read(row.token,'decimals()'),domain=read(row.transmitter,'localDomain()');
  const extra=Object.entries(row.extra).filter(([symbol])=>row.domain===26||
    pairs(env).some(p=>p.domain===row.domain&&p.symbol===symbol)).map(([symbol,t])=>{
    contracts.push(code(t.token),code(t.manager),code(service(env)));
    return {symbol,t,precision:read(t.token,'decimals()'),token:read(service(env),'resolveTokenAddress(bytes32)',t.id),
      manager:read(service(env),'resolveTokenManager(bytes32)',t.id)};
  });
  const result=new Map();
  // Some RPCs reject large batches. Preserve IDs when chunking.
  while(calls.length){
    const {stdout}=await promisify(execFile)('curl',['--proto','=https','--max-time','30','--retry','2','-fsS',row.rpc,
    '-H','Content-Type: application/json','--data',JSON.stringify(calls.splice(0,10))],{maxBuffer:4e6});
    for(const x of JSON.parse(stdout))result.set(x.id,x.result);
  }
  assert.equal(Number(result.get(chain)),row.chain);
  assert(Number(result.get(block))>0);
  assert.equal(u.defaultAbiCoder.decode(['address'],result.get(minter))[0].toLowerCase(),official.TokenMinterV2.toLowerCase());
  assert.equal(Number(result.get(domain)),row.domain);
  assert.equal(Number(result.get(decimals)),6);
  const hashes=contracts.map(i=>{const bytes=result.get(i);assert(bytes?.length>4);return u.keccak256(bytes);});
  for(const a of extra){
    assert.equal(Number(result.get(a.precision)),a.t.decimals);
    for(const k of ['token','manager'])assert.equal(u.defaultAbiCoder.decode(['address'],result.get(a[k]))[0],a.t[k]);
  }
  console.log(JSON.stringify({env,chain:row.chain,domain:row.domain,block:Number(result.get(block)),assets:['USDC',...extra.map(a=>a.symbol)],hashes}));
}
import {readFileSync} from 'node:fs';
const records=JSON.parse(readFileSync(new URL('./t48-results.json',import.meta.url))).official;
const pending=[5042,5042002].flatMap(env=>[destination(env),...routes(env)].map(row=>[env,row]));
async function worker(){
  while(pending.length){
    const [env,row]=pending.shift();
    if(process.env.CHECK_CHAIN && String(row.chain)!==process.env.CHECK_CHAIN)continue;
    try{await inspect(env,row);}catch(e){console.error(env,row.name,e.message.slice(0,150));process.exitCode=1;}
  }
}
await Promise.all(Array.from({length:5},worker));
