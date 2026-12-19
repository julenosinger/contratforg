import {tokens} from '../contractforge-deploy/studio/networks.js';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../contractforge-deploy/',import.meta.url));
const csp=fs.readFileSync(root+'_headers','utf8').match(/Content-Security-Policy: (.*)/)[1];
const server=http.createServer((req,res)=>{
 const p=req.url.split('?')[0],f=path.join(root,['/swap','/','/solidity-workspace','/propamm-builder','/deployment-wizard','/contract-registry'].includes(p)?'index.html':p);
 if(!f.startsWith(root)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);return res.end();}
 const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
 res.writeHead(200,{'Content-Type':(mime[path.extname(f)]||'application/octet-stream')+'; charset=utf-8','Content-Security-Policy':csp});
 fs.createReadStream(f).pipe(res);
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage({viewport:{width:390,height:844},ignoreHTTPSErrors:false});
 const errors=[];page.on('pageerror',e=>{console.log('error',e.message);errors.push(e.message)});
 const data=process.env.REPLAY&&JSON.parse(fs.readFileSync(process.env.REPLAY));
 const ids=['0x466f334e87e6a5e08c46d2f2769248a9478c6cc34991f11bd42d4531b6303ae3','0xe665c4b75b69db165559ee109468440ef9132e3c6f036deec952aba8ade4c56b'];
 const url=(process.env.PREVIEW||'http://127.0.0.1:'+server.address().port)+'/deployment-wizard?chain=99801&amm='+ids[0]+'&hedge='+ids[1];
 if(data)await page.route('https://testnet-rpc.elysium.kinetiq.xyz/**',async route=>{
  const {method,params,id}=route.request().postDataJSON();
  const key=JSON.stringify([method,...params]);
  const match=Object.keys(data).find(x=>x.toLowerCase()===key.toLowerCase()||
   (/^eth_(getCode|call)$/.test(method)&&params.at(-1)===data['["eth_blockNumber"]']&&x.toLowerCase()===key.replace(params.at(-1),'latest').toLowerCase()));
  if(!match){console.log('missing',key.slice(0,120));errors.push(method);}
  return route.fulfill({headers:{'access-control-allow-origin':'*'},json:{jsonrpc:'2.0',id,result:data[match]}});
 });
 await page.goto(url);
 const click=name=>page.getByRole('button',{name,exact:true}).click({timeout:10000});
 await page.locator('#cf-wiz-chain').waitFor({timeout:30000});
 assert.equal(await page.locator('#cf-wiz-chain').inputValue(),'elysium');
 assert.equal(await page.locator('#cf-recover-0').inputValue(),ids[0]);
 await click('Apply network');
 await page.waitForFunction(()=>!document.querySelector('#studio').hasAttribute('aria-busy'));
 await click('Recover creation hashes');
 await page.waitForFunction(()=>!document.querySelector('#studio').hasAttribute('aria-busy'),null,{timeout:190000});
 console.log(await page.locator('#cf-status').textContent());
 console.log((await page.locator('#mount-installation').innerText()).slice(0,1200));
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('cf:studio:records')).length),2);
 assert.equal(await page.locator('#cf-wiz-goal').inputValue(),'1.0');
 await click('Continue to 12–14');
 assert(await page.locator('#cf-wiz-operation').isVisible());
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);
 console.log('PASS signature-free Wizard recovery and return to configuration',data?'replay':'public RPC');
}finally{await browser.close();server.close();}
