import {gov,config} from './treasury-config.mjs';
import {risk,permissions} from '../contractforge-deploy/treasury-t1/generator.js';
import {chromium} from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../contractforge-deploy/',import.meta.url));
const csp=fs.readFileSync(root+'_headers','utf8').match(/Content-Security-Policy: (.*)/)[1];
const server=http.createServer((req,res)=>{
  let file=path.join(root,req.url.split('?')[0]);
  if(!file.startsWith(root))return res.writeHead(400).end();
  if(!fs.existsSync(file)||fs.statSync(file).isDirectory())file=root+'index.html';
  const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
  res.writeHead(200,{'Content-Type':type[path.extname(file)]||'application/octet-stream','Content-Security-Policy':csp});
  fs.createReadStream(file).pipe(res);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({executablePath:process.env.CHROME||undefined});
const url=process.env.PREVIEW||'http://127.0.0.1:'+server.address().port;
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];
 page.on('pageerror',e=>{console.log(e.message);errors.push(e.message);});
 page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200));});
 await page.goto(url+'/treasury?mode=governance&preset=elligentt');
 const click=text=>page.locator('#treAdvanced').getByRole('button',{name:text,exact:true}).click();
 const fill=async (k,value)=>{
   const locator=page.locator('#t1-'+k);
   await locator.evaluate(el=>{el.closest('details').open=true;});
   await locator.fill(String(value));
 };
 const build=async name=>{
   await page.check('#t1-confirmed');
   await click('Generate contract');
   const status=page.locator('#treAdvanced [role=status]');
   await page.waitForFunction(()=>!document.querySelector('#treAdvanced [role=status]').textContent.includes('Checking'));
   console.log(name,await status.textContent());
   assert.match(await status.textContent(),/Generated/);
   assert((await page.locator('#t1-output pre').textContent()).includes('contract '+name+' '));
   await click('Compile locally');
   await page.waitForFunction(()=>!document.querySelector('#treAdvanced [role=status]').textContent.includes('Compiling'),null,{timeout:90000});
   console.log(await status.textContent());
   assert.match(await status.textContent(),/Compiled/);
   for(const type of ['source','ABI','bytecode']){
     const wait=page.waitForEvent('download');
     await click('Export '+type);
     const file=await wait;
     assert(file.suggestedFilename().startsWith(name));
     assert(fs.statSync(await file.path()).size>200);
   }
 };
 for(const k of ['signers','max','daily','guardian'])await fill(k,gov[k]);
 await build(gov.name);
 await click('B · Configure Vault');
 const vault=config();
 for(const k of [...permissions,'destinations'])await fill(k,vault[k]);
 for(const [i,a] of vault.assets.entries())for(const k of risk)await fill(i+'-'+k,a[k]);
 await build(vault.name);
 assert.equal(await page.locator('#ctor_arg_0').count(),1);
 await click('Test Lab');
 const simulated=await page.evaluate(async()=>{
   await labLoadContract();
   if(document.getElementById('lab_arg_ctor_0')?.value)await labDeployWithArgs();
   const result=[LAB.contract?.name,document.getElementById('lab_log').textContent.slice(-450)];
   navigateTo('treasury');
   return result;
 });
 assert.equal(simulated[0],vault.name,simulated[1]);
 console.log('PASS local governance and linked vault in Test Lab');
 await page.setViewportSize({width:390,height:844});
 await page.waitForTimeout(350);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await click('Deployment sequence');
 assert(await page.locator('#t1-guide').isVisible());
 await page.locator('#t1-guide button').click();
 await page.selectOption('#treMode','basic');
 await page.evaluate(()=>{document.getElementById('treEnforce').checked=true;genTreasury();});
 assert(await page.evaluate(()=>pendingSource.code.includes('unsupported asset')));
 assert.deepEqual(errors,[]);
 console.log('PASS builders, export, constructor, mobile, guide, Basic allowlist');
}finally{await browser.close();server.close();}
