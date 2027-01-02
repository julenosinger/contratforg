import {real as gov,config} from './treasury-config.mjs';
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
 const page=await browser.newPage({permissions:['clipboard-read','clipboard-write'],viewport:{width:1280,height:800}});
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
 const wide=process.env.WIDE==='1';
 const selectMode=async value=>{
   const mode=page.locator('#t1-capacity');
   await mode.evaluate(el=>{el.closest('details').open=true;});
   await mode.selectOption(value);
   assert.equal(await mode.inputValue(),value);
 };
 let exported;
 const build=async name=>{
   await page.check('#t1-confirmed');
   await click('Generate contract');
   const status=page.locator('#treAdvanced [role=status]');
   await page.waitForFunction(()=>!document.querySelector('#treAdvanced [role=status]').textContent.includes('Checking'));
   console.log(name,await status.textContent());
   assert.match(await status.textContent(),/Generated/);
   assert((await page.locator('#t1-output pre').textContent()).includes('contract '+name+' '));
   assert(await page.evaluate(()=>reqBlockReason().includes('compile') && matLevel(pendingSource.template)==='experimental'));
   await click('Compile locally');
   await page.waitForFunction(()=>!document.querySelector('#treAdvanced [role=status]').textContent.includes('Compiling'),null,{timeout:90000});
   console.log(await status.textContent());
   assert.match(await status.textContent(),/Compiled/);
   assert(await page.evaluate(()=>!reqBlockReason() && window.cfTreasury.bind()?.b.runtimeBytes>0));
   assert.match(await page.locator('#treAdvanced aside').innerText(),/Artifact 0x[0-9a-f]{64}/);
   assert(await page.evaluate(()=>{
     const binding=window.cfTreasury.bind();
     const old=binding.plan.chain;
     binding.plan.chain=old+1;
     try{return reqBlockReason().includes('dependency plan');}
     finally{binding.plan.chain=old;}
   }));
   await click('Copy complete source');
   const copied=await page.evaluate(()=>navigator.clipboard.readText());
   if(wide){
     assert.match(copied,/^\/\/ SPDX-License-Identifier: MIT\n\/\/ ContractForge T4\.9 .*\npragma solidity/);
     assert.match(copied,/UNLIMITED_STRUCTURAL_CAPACITY=true/);
   }else assert.match(copied,/^\/\/ SPDX-License-Identifier: MIT\n\/\/ ContractForge T4\.9 .*\npragma solidity/);
   assert.equal(copied,await page.evaluate(()=>pendingSource.code));
   for(const type of ['source','ABI','bytecode','review',...(name.includes('Vault')?['Evidence ABI']:['Registry ABI'])]){

     const wait=page.waitForEvent('download');
     await click('Export '+type);
     const file=await wait;
     assert(file.suggestedFilename().startsWith(name));
     if(type==='source')assert.equal(fs.readFileSync(await file.path(),'utf8'),copied);
     if(type==='review'){
       const review=JSON.parse(fs.readFileSync(await file.path()));
       exported=await file.path();
       assert.equal(review.configuration.capacity,wide?'unlimited':'fixed');
       assert.equal(review.status.deploymentReady,false);
       assert.equal(review.configuration.chain,5042);
       const plan=review.deploymentPlan;
       assert.equal(review.schemaVersion,'4.9');
       assert.equal(plan.version,5);
       assert.equal(plan.integrity.unidentified,'quarantined');
       assert.equal(plan.integrity.historicalReceipt,name.includes('Vault'));
       assert(plan.releaseChecks.length>=4);
       assert.equal(plan.chain,5042);
       assert.equal(plan.capacity,review.configuration.capacity);
       assert.deepEqual(plan.children,name.includes('Vault')?['TreasuryEvidence']:['TreasuryRouteRegistry']);
       assert.equal(plan.initWithArguments,review.initBytes+(name.includes('Vault')?32:0));
       assert(plan.requiresIndependentReview && plan.sequence.length>=3);
       assert.equal(review.target,name);
       if(name.includes('Vault'))assert.equal(review.authorization.domain.version,'4');
       assert.equal(review.artifact,await page.evaluate(()=>window.cfTreasury.bind().artifact));
     }
     assert(fs.statSync(await file.path()).size>200);
   }
 };
 for(const k of ['signers','max','daily','guardian','tokens'])await fill(k,gov[k]);
 await fill('max','1000000000000000000000');
 assert.match(await page.locator('#treAdvanced aside').innerText(),/Native Transaction: enter/);
 await fill('max',gov.max);
 assert.match(await page.locator('#treAdvanced aside').innerText(),/1000 USDC → 1000000000000000000000/);
 await page.reload();
 await page.waitForSelector('#t1-max',{state:'attached'});
 assert.equal(await page.inputValue('#t1-max'),'1000');
 assert(!await page.isChecked('#t1-confirmed'));
 assert.equal(await page.inputValue('#t1-capacity'),'fixed');
 if(wide){
   await selectMode('unlimited');
   assert.equal(await page.locator('#t1-hardDaily').count(),0);
   await page.reload();
   assert.equal(await page.inputValue('#t1-capacity'),'unlimited');
 }
 await build(gov.name);
 await page.evaluate(()=>{window.oldBuild=window.cfTreasury.bind();window.oldOp=deployOpSnapshot();toggleTheme();});
 await fill('threshold','3');
 assert(await page.evaluate(()=>!pendingSource.code && !window.__lastCompiledABI && !window.__lastCompiledBytecode));
 assert(await page.evaluate(()=>{
    try{assertOpUnchanged(window.oldOp);return false;}catch(e){return e.fatal;}
 }));
 await fill('threshold','2');
 await build(gov.name);
 await click('B · Configure Vault');
 const vault=config();
 if(wide){
   await selectMode('unlimited');
   assert.equal(await page.locator('#t1-0-structural').count(),0);
   await fill('0-withdrawal','65');
 }
 await fill('search','HyperEVM');
 assert((await page.locator('#t1-list label').first().innerText()).includes('19'));
 await page.check('#t1-domain-19');
 await page.getByText('Prepare a route change',{exact:true}).click();
 await page.getByLabel('Current route version',{exact:true}).fill('1');
 await page.getByLabel('Maximum gross exposure in tokens',{exact:true}).fill('100');
 const proposal=page.waitForEvent('download');
 await click('Export proposal data');
 const change=JSON.parse(fs.readFileSync(await (await proposal).path()));
 assert.equal(change.capacity,wide?'unlimited':'fixed');
 assert.equal(change.cap,'100000000');
 assert.equal(change.steps.length,2);
 await fill('search','');
 await page.check('#t1-plan-5');
 await page.check('#t1-fast-0');
 const download=page.waitForEvent('download');
 await click('Export routes');
 const plan=JSON.parse(fs.readFileSync(await (await download).path()));
 assert.deepEqual(plan.fast,[0]);
 assert.equal(plan.selected.length,7);
 assert.equal(plan.planningOnly[0].domain,5);
 assert(!plan.selected.some(r=>r.domain===5));
 await page.uncheck('#t1-plan-5');
 await page.uncheck('#t1-domain-19');
 await page.uncheck('#t1-fast-0');
 assert.equal(await page.locator('#t1-list [data-network]').count(),29);
 for(const k of [...permissions,'destinations','quorum','verifiers','emitters'])await fill(k,vault[k]);
 for(const [i,a] of vault.assets.entries())for(const k of risk)await fill(i+'-'+k,a[k]);
 const commitment='0x'+'01'.repeat(32);
 await page.locator('#t1-policy').evaluate(el=>{el.closest('details').parentElement.closest('details').open=true;});
 await fill('policy',['123456','EURC',commitment,commitment,vault.Admin,vault.Settlement,'0.5',commitment,'0'].join(' '));
 const sourceDownload=page.waitForEvent('download');
 await click('Export source proposal');
 const scoped=JSON.parse(fs.readFileSync(await (await sourceDownload).path(),'utf8'));
 assert.equal(scoped.cap,'500000');
 assert.equal(scoped.steps[0].target,'Vault.evidence().registry()');
 await fill('Admin',gov.signers.split('\n')[0]);
 assert.match(await page.locator('#treAdvanced aside').innerText(),/Shared wallet · Treasury signers \/ Vault Admin/);
 await fill('Admin',vault.Admin);
 await fill('absoluteFee','499');
 await page.check('#t1-confirmed');
 await click('Generate contract');
 await page.waitForFunction(()=>document.querySelector('#treAdvanced [role=status]').textContent.includes('Absolute structural'));
 await fill('absoluteFee','650');
 await page.locator('#t1-rolling').evaluate(el=>{el.closest('details').open=true;});
 await page.check('#t1-rolling');
 await build(vault.name);
 assert.match(await page.locator('#t1-output pre').textContent(),/MAX_FEE = 650/);
 assert.match(await page.locator('#t1-output pre').textContent(),/ROLLING=true/);
 assert.match(await page.locator('#treAdvanced aside').innerText(),/gas for principal code deposit/);
 assert.equal(await page.locator('#ctor_arg_0').count(),1);
 assert(await page.evaluate(()=>{
   const s=window.oldBuild;
   try{window.cfTreasury.verify({treasuryBinding:s,target:s.b.target,abi:s.abi,bytecode:s.code},activeNetwork);return false;}
   catch(e){return e.message.includes('build changed');}
 }));
 assert(await page.evaluate(()=>{
   const s=window.cfTreasury.bind();
   const wrong=Object.keys(NETWORKS).find(k=>NETWORKS[k].chainIdDec===5042002);
   try{window.cfTreasury.verify({treasuryBinding:s,target:s.b.target,abi:s.abi,bytecode:s.code,compilerSha256:s.b.compilerSHA256},wrong);return false;}
   catch(e){return e.message.includes('build changed');}
 }));
 assert(await page.evaluate(async()=>{
   const compiled=await compilePending();
   const binding=window.cfTreasury.bind();
   if(compiled.treasuryBinding!==binding)return false;
   const arg=document.getElementById('ctor_arg_0');
   arg.value='0x3600000000000000000000000000000000000000';
   const values=[arg.value];
   compiled.confirmedArgs=new ethers.utils.Interface(compiled.abi).encodeDeploy(values);
   compiled.confirmedFields=JSON.stringify(ctorSummary());
   const op=deployOpSnapshot();
   window.cfTreasury.verify(compiled,activeNetwork,values);
   arg.value='';
   try{assertOpUnchanged(op);return false;}catch(e){if(!e.fatal)return false;}
   try{window.cfTreasury.verify(compiled,activeNetwork,values);return false;}
   catch(e){return e.message.includes('constructor changed');}
 }));
 await click('Test Lab');
 const simulated=await page.evaluate(async()=>{
   await labLoadContract();
   if(document.getElementById('lab_arg_ctor_0')?.value)await labDeployWithArgs();
   const result=[LAB.contract?.name,document.getElementById('lab_log').textContent.slice(-450)];
   navigateTo('treasury');
   return result;
 });
 assert.equal(simulated[0],vault.name,simulated[1]);
 assert.match(simulated[1],/TreasuryEvidence linked .*verifier quorum 2 .*initial stop mask 63/);
 console.log('PASS local governance and linked vault in Test Lab');
 await click('Solidity Workspace');
 for(const action of ['Import current builder','Compile project']){
   await page.locator('#studio').getByRole('button',{name:action,exact:true}).click();
   await page.waitForFunction(()=>!document.querySelector('#studio').hasAttribute('aria-busy'),null,{timeout:140000});
   const result=await page.locator('#cf-status').textContent();
   assert.doesNotMatch(result,/^Stopped/);
 }
 assert.equal(await page.locator('#cf-contracts').inputValue(),'Builder.sol:'+vault.name);
 await page.evaluate(()=>navigateTo('treasury'));
 console.log('PASS Workspace selects the Vault ahead of TreasuryEvidence');
 if(wide){
   await selectMode('fixed');
   assert(await page.evaluate(()=>!pendingSource.code && !window.cfTreasury.bind()));
   page.once('dialog',d=>{errors.push('Unexpected native dialog');d.dismiss();});
   const pick=page.waitForEvent('filechooser');
   await click('Import review');
   await (await pick).setFiles({name:'review.json',mimeType:'application/json',buffer:fs.readFileSync(exported)});
   await page.getByRole('dialog').waitFor();
   assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Cancel');
   await page.keyboard.press('Escape');
   await page.locator('dialog.t1-decision').waitFor({state:'detached'});
   assert.equal(await page.inputValue('#t1-capacity'),'fixed');
   await page.locator('#treAdvanced input[type=file]').setInputFiles({name:'review.json',mimeType:'application/json',buffer:fs.readFileSync(exported)});
   await page.getByRole('button',{name:'Confirm Import'}).click();
   await page.waitForFunction(()=>document.querySelector('#t1-capacity')?.value==='unlimited');
   assert.equal(await page.inputValue('#t1-0-withdrawal'),'65');
   assert(!await page.isChecked('#t1-confirmed'));
 }
 await page.setViewportSize({width:390,height:844});
 await page.waitForTimeout(350);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await click('Deployment sequence');
 assert(await page.locator('#t1-guide').isVisible());
 await page.locator('#t1-guide button').click();
 await page.evaluate(()=>{activeNetwork=Object.keys(NETWORKS).find(k=>NETWORKS[k].chainIdDec===5042002);updateSideNet();});
 assert(await page.evaluate(()=>!pendingSource.code && !pendingCtorArgs.length && !window.cfTreasury.bind()));
 await page.selectOption('#treMode','basic');
 await page.evaluate(()=>{document.getElementById('treEnforce').checked=true;genTreasury();});
 assert(await page.evaluate(()=>pendingSource.code.includes('unsupported asset')));
 await page.selectOption('#treMode','governance');
 assert(await page.evaluate(()=>!pendingSource.code && !document.querySelector('#currentContract button') &&
   !document.getElementById('ctor_arg_0') && !document.querySelector('#sec-treasury .mat-reviewed')));
 await page.locator('.t1-choice details summary').click();
 await page.locator('.t1-choice details button').nth(2).waitFor({state:'visible'});
 await page.goto(url+'/solidity-workspace?tab=security');
 await page.getByRole('heading',{name:'Security Center',exact:true}).waitFor({state:'visible',timeout:15000});
 assert.deepEqual(errors,[]);
 console.log('PASS artifact binding, stale publication, theme, network, archive and mode');
 console.log('PASS builders, export, constructor, mobile, guide, Basic allowlist');
}finally{await browser.close();server.close();}
