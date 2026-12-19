// Exercise the actual Balança dashboard against an isolated Anvil subprocess.
// No public wallet or RPC. The signed data never leaves this process.
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createServer} from 'node:net';
import {ethers as E} from 'ethers';
import {chromium} from 'playwright';
import path from 'node:path';
import {identity,inspectReceipt,manifest,creation} from '../contractforge-deploy/studio/deployment.js';
globalThis.ethers=E;
const root=process.env.BALANCA_ROOT,require=createRequire(import.meta.url);
assert(root,'Set BALANCA_ROOT to the paired checkout');
const c=require(root+'/multi/registry.js').get('testnet');
const pin=require(root+'/vault/forge-build.json');
const mock=require(root+'/vault/compile.cjs').Mock;
const net={label:'Elysium Testnet',chainIdDec:99801,isMainnet:false,explorer:c.explorer};
const probe=createServer();
await new Promise(resolve=>probe.listen(0,'127.0.0.1',resolve));
const {port}=probe.address();
await new Promise(resolve=>probe.close(resolve));
const node=spawn('anvil',['--port',String(port),'--host','127.0.0.1','--chain-id','99801','--silent']);
const origin='http://127.0.0.1:18699';
const rpc=async(method,params=[])=>{
 const r=await fetch('http://127.0.0.1:'+port,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:1,method,params,jsonrpc:'2.0'})});
 const {error,result}=await r.json();if(error)throw Error(error.message);return result;
};
let browser,page;
try{
 browser=await chromium.launch({executablePath:process.env.CHROME});
 assert.equal(node.exitCode,null);assert.match(await rpc('web3_clientVersion'),/anvil/i);
 assert.equal(BigInt(await rpc('eth_chainId')),99801n);
 const [owner,guardian,reporter,verifier,user,observer]=await rpc('eth_accounts');
 const send=async tx=>{
  const hash=await rpc('eth_sendTransaction',[tx]);
  for(let i=0;i<80;i++){
   const receipt=await rpc('eth_getTransactionReceipt',[hash]);
   if(receipt){assert.equal(BigInt(receipt.status),1n);return receipt;}
   await new Promise(ok=>setTimeout(ok,50));
  }
  throw Error('Local transaction receipt timed out');
 };
 for(const [token,decimals] of [[c.wrapped,18],[c.usdc,6]]){
  const m=await send({from:owner,data:mock.bytecode+new E.utils.Interface(mock.abi).encodeDeploy([decimals]).slice(2)});
  await rpc('anvil_setCode',[token,await rpc('eth_getCode',[m.contractAddress,'latest'])]);
 }
 const create=async(build,name,args)=>{
  const id=name+'.sol:'+name,x=build.contracts[id];
  const artifact={id,name,deployable:true,abi:x.abi,evm:{bytecode:{object:x.creation.slice(2)},deployedBytecode:x.runtime}};
  const a=await identity(build.info,artifact,args,c.chain,owner);
  const m=await send({from:owner,data:creation(artifact,args)});
  return inspectReceipt(rpc,net,artifact,a,m.transactionHash);
 };
 const unit=10n**18n;
 const markets=[];
 for(const build of [require(root+'/vault/forge-v3.json'),pin]){
  const a=await create(build,'BalancaAMM',[c.wrapped,c.usdc,owner,guardian,reporter,verifier,String(50n*unit),String(unit)]);
  const h=await create(build,'HedgeMandate',[a.address,user,observer]);
  await send({from:owner,to:h.address,data:new E.utils.Interface(h.abi).encodeFunctionData('setRisk',[100n*unit,10n*unit,1,200n*unit])});
  await send({from:owner,to:a.address,data:new E.utils.Interface(a.abi).encodeFunctionData('bindMandate',[h.address])});
  markets.push(manifest([a,h]));
 }
 const hedge=markets[1].contracts[1],iface=new E.utils.Interface(hedge.abi);
 page=await browser.newPage({viewport:{width:1280,height:900}});
 page.setDefaultTimeout(18000);
 let signer=guardian,size='-0.4',lots=-40,authorizations=0;
 const errors=[];
 page.on('pageerror',err=>errors.push(String(err)));
 page.on('dialog',async dialog=>{assert.match(dialog.message(),/Review in wallet/);await dialog.accept();});
 await page.exposeFunction('labWallet',async({method,params})=>{
  if(method==='eth_accounts')return [signer];
  if(method==='eth_chainId')return E.utils.hexValue(c.chain);
  assert.equal(method,'eth_sendTransaction');const [tx]=params;
  assert.equal(tx.to,hedge.address);assert.equal(tx.from.toLowerCase(),signer);
  assert.equal(tx.value,'0x0');assert(['attestPosition','reconcilePosition','invalidatePosition'].includes(iface.parseTransaction(tx).name));
  authorizations++;return (await send(tx)).transactionHash;
 });
 await page.addInitScript(()=>{window.ethereum={request:x=>window.labWallet(x),on:()=>{}};});
 await page.route('**/*',async route=>{
  const req=route.request(),url=req.url();
  if(url.startsWith(origin+'/api/'))return route.fulfill({json:{history:[],events:[],cursors:[]}});
  if(url.startsWith(origin+'/')){
   const name=new URL(url).pathname.slice(1)||'index.html';
   assert(/^[a-zA-Z0-9_./-]+$/.test(name)&&!name.includes('..'));
   const file=path.join(root,name);
   return fs.existsSync(file)?route.fulfill({path:file}):route.fulfill({status:404});
  }
  const reply=data=>route.fulfill({headers:{'access-control-allow-origin':'*','access-control-allow-headers':'content-type'},json:data});
  if(req.method()==='OPTIONS')return reply({});
  if(req.method()!=='POST')return route.abort();
  const body=req.postDataJSON(),time=Date.now(),timestamp=E.utils.hexValue(Math.floor((time-1000)/1000));
  if(url===c.infoURL){
   const universe=Array.from({length:136},(_,i)=>({name:i===135?'HYPE':'X'+i,szDecimals:2}));
   return reply(({clearinghouseState:{time:time-2500,marginSummary:{accountValue:'60',totalMarginUsed:'5'},assetPositions:size==='0'?[]:[{position:{coin:'HYPE',szi:size}}]},
    l2Book:{coin:'HYPE',time,levels:[[{px:'99'}],[{px:'101'}]]},metaAndAssetCtxs:[{universe},universe.map(()=>({oraclePx:'100',markPx:'100'}))]})[body.type]||[]);
  }
  const {id,method,params}=body;
  if(!['eth_chainId','eth_call','eth_getTransactionByHash','eth_getTransactionReceipt','eth_getBlockByNumber','eth_getCode','eth_getLogs','eth_estimateGas'].includes(method))return route.abort();
  const wrap=result=>reply({id,jsonrpc:'2.0',result});
  if(new URL(url).origin===new URL(c.rpcURL).origin){
   if(method==='eth_getBlockByNumber'&&params[0]==='finalized')return wrap(await rpc(method,['latest',false]));
   return wrap(await rpc(method,params));
  }
  if(url!=='https://rpc.hyperliquid-testnet.xyz/evm')return route.abort();
  if(method==='eth_chainId')return wrap('0x3e6');
  if(method==='eth_getBlockByNumber')return wrap({number:'0x30',timestamp,hash:E.utils.id('lab-'+timestamp)});
  const encode=E.utils.defaultAbiCoder.encode.bind(E.utils.defaultAbiCoder);
  const addr=BigInt(params[0].to);
  if(addr===0x800n)return wrap(encode(['int64','uint64','int64','uint32','bool'],[lots,0,0,1,false]));
  if(addr===0x80fn)return wrap(encode(['int64','uint64','uint64','int64'],[60000000,6000000,0,0]));
  if(addr===0x80an)return wrap(encode(['tuple(string,uint32,uint8,uint8,bool)'],[['HYPE',1,2,20,false]]));
  return route.abort();
 });
 await page.goto(origin+'/');await page.click('#monitorBtn');await page.selectOption('#netSelect','testnet');await page.click('#riskTab');
 await page.click('#forgePanel summary');
 const click=async id=>{await rpc('evm_mine');await page.click('#'+id);};
 for(const data of markets){
  await page.setInputFiles('#forgeManifest',{name:'local.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
  await click('forgeVerify');
  await page.waitForFunction(()=>document.querySelector('#forgeStatus').textContent.startsWith('Verified at'));
  assert.match(await page.innerText('#protocolMetrics'),/Divergent/);
 }
 console.log('PASS v3 and v4 manifest, canonical receipts and Risk drift');
 await page.click('#liveHedge > summary');await page.click('#positionPanel > summary');
 await click('readPosition');await page.waitForFunction(()=>document.querySelector('#orderView').textContent.includes('"sourcesAgree": true'));
 await click('witnessPosition');await page.waitForFunction(()=>document.querySelector('#positionStatus').textContent.includes('Witness submitted'));
 signer=observer;lots=0;
 await click('confirmPosition');await page.waitForFunction(()=>document.querySelector('#protocolAction').textContent.includes('Position changed'));
 assert.equal(authorizations,1);lots=-40;
 await click('confirmPosition');await page.waitForFunction(()=>document.querySelector('#positionStatus').textContent.includes('Current at last check'));
 assert.equal(authorizations,2);
 assert.equal(BigInt(await rpc('eth_call',[{to:hedge.address,data:iface.encodeFunctionData('margin')},'latest'])),54000000n);
 console.log('PASS witness, rejected conflicting precompile, second signer and lower free margin');
 size='0';lots=0;await click('forgeVerify');
 await page.waitForFunction(()=>document.querySelector('#positionStatus').textContent.includes('Divergent'));
 await click('invalidatePosition');
 await page.waitForFunction(()=>document.querySelector('#positionStatus').textContent.includes('Expired or unconfirmed'));
 assert.equal(authorizations,3);assert.deepEqual(errors,[]);
 console.log('PASS full liquidation drift and suspended protection · isolated Anvil only');
} catch(err){
 if(page)for(const id of ['forgeStatus','positionStatus','protocolAction'])console.log(id,(await page.innerText('#'+id)).slice(0,300));
 throw err;
}finally{await browser?.close();node.kill();}
