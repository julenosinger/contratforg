import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../contractforge-deploy/',import.meta.url));
const csp=fs.readFileSync(root+'_headers','utf8').match(/Content-Security-Policy: (.*)/)[1];
const server=http.createServer((req,res)=>{
 const p=req.url.split('?')[0],f=path.join(root,p==='/swap'||p==='/'?'index.html':p);
 if(!f.startsWith(root)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);return res.end();}
 const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
 res.writeHead(200,{'Content-Type':(mime[path.extname(f)]||'application/octet-stream')+'; charset=utf-8','Content-Security-Policy':csp});
 fs.createReadStream(f).pipe(res);
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage({viewport:{width:1300,height:940}});
 const errors=[];
 page.on('pageerror',err=>{errors.push(err.message);console.log('Page error',err.message);});
 page.on('console',msg=>{if(msg.type()==='error')console.log('console',msg.text().slice(0,170));});
 await page.goto((process.env.PREVIEW||'http://127.0.0.1:'+server.address().port)+'/swap#workspace');
 const state=page.locator('#cf-status');
 const click=async name=>{
   await page.locator('#studio').getByRole('button',{name,exact:true}).click({timeout:12000});
   await page.waitForFunction(()=>!document.querySelector('#studio').hasAttribute('aria-busy'),null,{timeout:140000});
   const message=await state.textContent();console.log(name,message);
   assert.doesNotMatch(message,/^Stopped/);
 };
 await page.locator('#cf-status').waitFor({timeout:8000});
 await click('New project');
 await click('Compile project');
 assert.match(await state.textContent(),/Compiled/);
 await click('Load Balança · PropAMM');
 assert.match(await state.textContent(),/matched/);
 assert.equal(await page.locator('#cf-arg7').count(),1);
 await click('Deployment Wizard');
 assert.equal(await page.locator('#cf-wiz-chain option').count(),6);
 await page.locator('#cf-wiz-chain').selectOption({label:'HyperEVM Testnet'});
 assert.equal(await page.locator('#cf-wiz-base').inputValue(),'0x'+'55'.repeat(20));
 await page.locator('#cf-wiz-goal').fill('50.0001');
 await click('Save public draft');
 await page.locator('#cf-wiz-goal').fill('7');
 await click('Restore draft');
 assert.equal(await page.locator('#cf-wiz-goal').inputValue(),'50.0001');
 await page.locator('#cf-wiz-chain').selectOption({label:'HyperEVM Mainnet'});
 assert.equal(await page.locator('#cf-wiz-goal').inputValue(),'');
 await page.locator('#cf-wiz-chain').selectOption({label:'HyperEVM Testnet'});
 assert.equal(await page.locator('#cf-wiz-goal').inputValue(),'50.0001');
 await click('6 · Compile Balança');
 assert.match(await state.textContent(),/matched/);
 await click('7 · Run isolated tests');
 assert.match(await state.textContent(),/snapshot passed/);
 await click('Test Lab');
 await click('Run Balança cycle');
 assert.match(await state.textContent(),/snapshot passed/);
 await click('Run sequence');await click('Inspect storage & balances');
 await page.getByText('Build a local call from the ABI',{exact:true}).click();
 await page.locator('#cf-method').selectOption({label:'observe((uint128,uint128,uint128,uint64,uint16,uint16,uint16,int16))'});
 assert.equal(await page.locator('[id^="cf-param"]').count(),8);
 await page.locator('#cf-localAlias').selectOption('hedge');
 await page.locator('#cf-method').selectOption('configure(address,uint64,uint128)');
 assert.equal(await page.locator('[id^="cf-param"]').count(),3);
 await page.locator('#cf-method').selectOption('position()');
 await click('Clear sequence');await click('Append local call');await click('Run sequence');
 assert.match(await page.locator('#studio pre:visible').textContent(),/1000000000000000000/);
 await click('Security Center');
 assert.match(await page.locator('#studio pre:visible').textContent(),/snapshot passed/);
 assert.match(await page.locator('#studio pre:visible').textContent(),/storage/);
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:900});await click('Project');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert(overflow<=2,'overflow '+overflow);
  if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/workspace-'+width+'.png'});
 }
 assert.deepEqual(errors,[]);
 console.log('PASS workspace Chromium');
}finally{server.close();await browser.close();}
