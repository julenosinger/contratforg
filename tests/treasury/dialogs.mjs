// Local and isolated preview browser checks. No wallet, no RPC submissions.
import {chromium} from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {config,gov,oz} from '../treasury-config.mjs';
import {archived} from '../../contractforge-deploy/treasury-t1/archived.js';
const root=fileURLToPath(new URL('../../contractforge-deploy/',import.meta.url));
const server=http.createServer((req,res)=>{
  let f=path.join(root,req.url.split('?')[0]);
  if(!f.startsWith(root))return res.writeHead(404).end();
  if(!fs.statSync(f,{throwIfNoEntry:false})?.isFile())f=root+'index.html';
  const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
  res.writeHead(200,{'Content-Type':type[path.extname(f)]||'application/octet-stream'});
  fs.createReadStream(f).pipe(res);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const preview=process.env.PREVIEW;
const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,
  proxy:preview&&process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY}:undefined});
try{
  const p=await browser.newPage();
  const errors=[];
  p.on('dialog',d=>{errors.push('Native confirmation');d.dismiss();});
  p.on('pageerror',e=>errors.push(e.message));
  const url=(preview||'http://127.0.0.1:'+server.address().port)+'/treasury?mode=';
  const input=k=>p.locator('#t1-'+k);
  const button=name=>p.getByRole('button',{name,exact:true});
  await p.goto(url+'vault&preset=elligentt');
  await button('A · Configure Governance').waitFor();
  assert.equal(await input('name').inputValue(),'ElligenttTreasuryVaultV2');
  await input('name').fill('LocalVault');
  await button('A · Configure Governance').click();
  await p.reload();await button('B · Configure Vault').click();
  await p.reload();assert.equal(await input('name').inputValue(),'LocalVault');
  console.log('PASS direct B, A/B, reload and saved preset');
  for(const [kind,chain] of [['governance',1],['vault',5042002]]){
    await p.goto(url+kind+'&chain='+chain);
    await input('capacity').waitFor({state:'attached'});
    assert.equal(await p.evaluate(()=>NETWORKS[activeNetwork].chainIdDec),chain);
    if(kind==='vault')await p.evaluate(()=>toggleTheme());
    const c=kind==='vault'?config(chain):{...gov,chain};
    const code=archived['4.3']({...c,capacity:'unlimited',name:'ImportedPolicy'},oz).code;
    const load=(s)=>p.locator('#treAdvanced input[type=file]').setInputFiles({name:'source.sol',mimeType:'text/plain',buffer:Buffer.from(s)});
    const prior=await input('name').inputValue();
    await load(code+'x');
    await p.locator('#treAdvanced [role=alert]').filter({hasText:'Import failed'}).waitFor();
    await load(code);
    const dialog=p.getByRole('dialog');
    await dialog.waitFor();
    assert.match(await dialog.innerText(),/T4.3[\s\S]*unlimited[\s\S]*Before[\s\S]*After/);
    await button('Cancel').click();
    await dialog.waitFor({state:'detached'});
    assert.equal(await input('name').inputValue(),prior);
    await load(code);await dialog.waitFor();
    await p.keyboard.press('Tab');
    assert.equal(await p.evaluate(()=>document.activeElement.textContent),'Confirm Import');
    await p.keyboard.press('Enter');
    await p.waitForFunction(()=>document.querySelector('#t1-name')?.value==='ImportedPolicy');
    assert(!await input('confirmed').isChecked());
    await p.reload();
    assert.equal(await input('name').inputValue(),'ImportedPolicy');
    console.log('PASS',kind,chain,'invalid, cancel, keyboard, import, reload');
  }
  await p.goto(url+'vault&chain=4663');
  await p.getByText(/Robinhood Chain · 4663/).first().waitFor();
  await p.goto(url+'vault&chain=46623');
  await p.getByText(/Network identity conflict/).first().waitFor();
  assert.equal(await input('capacity').inputValue(),'fixed');
  await p.goto(url+'vault&chain=61999');
  await p.getByText('Select a Solidity network to generate this contract.').waitFor();
  console.log('PASS mismatched chain warning and GenVM exclusion');
  assert.deepEqual(errors,[]);
}finally{await browser.close();server.close();}
