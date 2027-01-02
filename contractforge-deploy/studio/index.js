import {journal,reserved,operation} from './operations.js';
import {followAttempt,finalizedRecord} from './deployment.js';
import {recoveryBuild,v4} from './recovery.js';
import {mountWizard} from "./wizard.js";
import {verified,limits,check,canonical,validate,unzip,github,balanca,openzeppelin,defaults,foundry,pragmas,standard,fromStandard,compile,diagnostics,artifacts} from './project.js';
import {recoverAttempt,buildInfo,publicStore,deployPlan,manifest,importManifest,hashCode,address,checkChain,json,resolveArgs,inspectReceipt,identity,planCheck,orderAdapter} from './deployment.js';
import {pins} from './pins.js';

const host=document.querySelector('#workspace'), root=document.querySelector('#studio');
// Reparent the same workspace so navigation preserves drafts, compiled artifacts and Test Lab.
const studioRoutes={solidity:'project',propamm:'deploy',installation:'wizard',registry:'registry'};
let standalone=false;
function openArea(key){
  const route=Object.keys(studioRoutes).find(k=>studioRoutes[k]===key);
  if(standalone&&route)navigateTo(route);
  else show(key);
}
function openSection(section){
  if(Object.hasOwn(studioRoutes,section)){
    standalone=true;
    document.getElementById('mount-'+section).append(root);
    init();show(studioRoutes[section]);
  }else if(standalone){
    standalone=false;host.append(root);
  }
}
const node=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n;};
const add=(parent,...items)=>{parent.append(...items);return items.at(-1);};
const row=(p,cls='studio-row')=>add(p,node('div',cls));
const note=(p,text)=>add(p,node('p','studio-note',text));
const title=(p,text)=>add(p,node('h3','swb-h',text));
const panel=(p,text,expanded=false)=>{
  const box=add(p,node('details','studio-panel'));box.open=expanded;
  add(box,node('summary','',text));return box;
};
function options(select,items){
  select.replaceChildren(...items.map(o=>Array.isArray(o)?new Option(o[1],o[0]):new Option(o,o)));
}
function field(parent,id,label,type='text',value=''){
  const wrap=add(parent,node('div','field'));
  const l=add(wrap,node('label','',label));l.htmlFor='cf-'+id;
  const el=add(wrap,node(Array.isArray(type)?'select':type==='area'?'textarea':'input'));
  el.id=l.htmlFor;el.autocomplete='off';el.spellcheck=false;
  if(Array.isArray(type))options(el,type);
  else if(type!=='area')el.type=type;
  if(value!=='')el.value=value;
  return el;
}
let busy=false;
function button(parent,label,fn,primary=false){
  const b=add(parent,node('button','btn '+(primary?'btn-primary':'btn-ghost'),label));
  b.type='button';
  b.onclick=async()=>{
    if(busy)return;
    busy=true;root.setAttribute('aria-busy','true');b.disabled=true;
    status.textContent=label+'…';
    try{const text=await fn();status.textContent=typeof text==='string'?text:'Ready';}
    catch(e){status.textContent='Stopped · '+e.message;}
    finally{b.disabled=false;root.removeAttribute('aria-busy');busy=false;}
  };
  return b;
}
function download(name,data){
  const a=node('a');a.href=URL.createObjectURL(new Blob([json(data)],{type:'application/json'}));
  a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function output(p){return add(p,node('pre','studio-log'));}
function saved(key,fallback=[]){try{return JSON.parse(localStorage.getItem('cf:studio:'+key))??fallback;}catch{return fallback;}}
function save(key,data){localStorage.setItem('cf:studio:'+key,JSON.stringify(data));}
const active=()=>NETWORKS[activeNetwork];
const scope=()=>activeNetwork;
const store=publicStore(localStorage);
let files={},revision='',compiled=null,extra={},serial=0,worker,lastLab=null,oz,initialized=false;
let labMethod,labAlias,callFields,actor,expected,cycleEvidence;
let status,tabs,sections,netLabel,editor,paths,origin,versions,sourceFile,form,settings,results,info,diagnostic,
  contracts,args,alias,steps,queue,registry,labLog,security,history,sequence,labCount,funding,slotAlias,slotNumber;
function show(key){
  for(const [k,s] of Object.entries(sections)){
    s.hidden=k!==key;tabs[k].setAttribute('aria-pressed',String(k===key));
  }
  if(key==='registry')renderRegistry();
  if(key==='security')review();
}
function invalidate(clearPlan=true){
  ++serial;compiled=null;worker?.terminate();worker=null;lastLab=null;
  clearLocal();labLog.textContent='';diagnostic.textContent='Compile to refresh diagnostics and bytecode.';
  info.textContent='';args.replaceChildren();options(contracts,[]);
  if(clearPlan){steps=[];queue.value='[]';}
}
function network(){
  if(!initialized)return;
  const n=active();netLabel.textContent='Experimental workspace · unaudited · '+n.label+' · '+n.chainIdDec+' · '+n.gasSymbol+(n.isMainnet?' · REAL FUNDS':' · TEST');
  serial++;steps=[];queue.value='[]';formArgs();renderRegistry();
  status.textContent='Network selected · Review token addresses and constructor arguments.';
}
function config(){
  return {...extra,evmVersion:settings.evm.value,optimizer:{...extra.optimizer,enabled:settings.opt.value==='on',runs:Number(settings.runs.value)},
    viaIR:settings.ir.value==='on',metadata:{...extra.metadata,bytecodeHash:settings.hash.value},
    remappings:settings.maps.value.split('\n').map(s=>s.trim()).filter(Boolean)};
}
function configure(s=defaults(),v='0.8.30'){
  check(['0.8.24','0.8.30'].includes(v),'Unsupported compiler '+v);
  check([...settings.evm.options].some(x=>x.value===s.evmVersion),'Unsupported EVM target');
  extra=s;settings.version.value=v;settings.evm.value=s.evmVersion;
  settings.opt.value=s.optimizer?.enabled?'on':'off';settings.runs.value=s.optimizer?.runs??200;
  settings.ir.value=s.viaIR?'on':'off';settings.hash.value=s.metadata?.bytecodeHash||'ipfs';
  settings.maps.value=(s.remappings||[]).join('\n');
}
function fileView(name=paths.value){
  sourceFile=name;paths.value=name;editor.value=files[name]||'';
  editor.readOnly=!name;
  origin.textContent=revision+' · '+Object.keys(files).length+' files · '+pragmas(files).join(' / ');
}
function load(project){
  const next=validate(Object.entries(project.files));
  configure(project.settings,project.version);
  files=next;revision=project.revision||'Local files';invalidate();
  options(paths,Object.keys(files).sort());
  fileView(project.name in files?project.name:paths.value);
  show('project');
}
function project(){
  return {files:validate(Object.entries(files)),settings:config(),version:settings.version.value,revision,name:sourceFile};
}
function remember(){
  const list=[{...project(),time:new Date().toISOString(),plan:queue.value,network:scope()},...saved('history')].slice(0,12);
  while(JSON.stringify(list).length>3000000 && list.length>1)list.pop();
  save('history',list);versionList();
  return 'Local project version saved';
}
function versionList(){options(versions,saved('history').map((x,i)=>[String(i),x.time+' · '+x.revision.slice(0,22)]));}
async function dependencies(){return oz??=await openzeppelin();}
async function importFiles(input){
  const selected=[...input.files];
  check(selected.length && selected.length<=limits.count && selected.reduce((t,f)=>t+f.size,0)<=limits.archive,'Select up to 128 files / 4 MiB');
  if(selected.length===1 && selected[0].name.endsWith('.zip')){
    const entries=await unzip(new Uint8Array(await selected[0].arrayBuffer()));
    load({files:entries,revision:'ZIP · '+selected[0].name});
  }else if(selected.length===1 && selected[0].name.endsWith('.json')){
    const data=JSON.parse(await selected[0].text());
    if(data.language)load({...fromStandard(data,await dependencies()),version:settings.version.value});
    else load({files:data.files,settings:data.settings,version:data.version,revision:'Imported project'});
  }else {
    const entries=await Promise.all(selected.map(async f=>[f.webkitRelativePath||f.name,await f.text()]));
    const next=validate(entries);
    load({files:validate([...Object.entries(files),...Object.entries(next)]),settings:config(),version:settings.version.value});
  }
  input.value='';return 'Imported as text. Review paths, pragma and settings before compiling.';
}
// Flattened Treasury projects contain libraries and a verifier deployed by the Vault.
// Never preselect one of those helpers as the contract the user meant to deploy.
function treasuryEntry(source){
  if(!/^\/\/ ContractForge T[234](?:\.[123456789])? \| maturity: experimental/m.test(source||''))return;
  const target=source.match(/^contract (\w+) is ReentrancyGuard \{/m)?.[1];
  const chain=Number(source.match(/require\(block\.chainid\s*==\s*(\d+)\s*\);/)?.[1]);
  return {target,chain};
}
async function compileProject(){
  const before=serial;
  const p=project(),input=standard(p.files,p.settings,await dependencies());
  const {compiler,output:out}=await compile(input,p.version);
  check(before===serial,'Files or network changed. Compile again.');
  const lines=diagnostics(input,out);
  diagnostic.textContent=lines.join('\n')||'No compiler diagnostics.';
  check(!out.errors?.some(e=>e.severity==='error'),'Compilation failed. See file diagnostics.');
  const all=artifacts(out),meta=await buildInfo(input,compiler);
  check(serial===before,'Project changed');
  const pinned=meta.projectId==='efcfe2e4f5f9589e6ba399f12fb674d53fc30c8477075cea0cb5259bce07ade3';
  compiled={all,meta,input,compiler,pinned,lines};
  const names=Object.values(all).filter(a=>!a.file.startsWith('@openzeppelin/'));
  options(contracts,names.map(a=>[a.id,a.id+(a.deployable?'':' · abstract / interface')]));
  const primary=names.find(a=>a.deployable && treasuryEntry(p.files[a.file])?.target===a.name);
  contracts.value=primary?.id||names.find(a=>a.deployable)?.id||names[0]?.id||'';
  info.textContent=compiler.version+' · SHA-256 '+compiler.sha256+'\n'+
    names.map(a=>a.name+' · '+(a.deployable?hashCode('0x'+a.evm.bytecode.object):'no deployable bytecode')).join('\n');
  formArgs();review();
  return 'Compiled '+names.length+' project artifacts'+(pinned?' · Balança '+pins.commit.slice(0,8)+' matched':'');
}
function ready(){check(compiled,'Compile the project first');return compiled;}
async function preset(){
  load({files:await balanca(),settings:defaults(),version:'0.8.30',name:'BalancaAMM.sol',revision:'Balança · '+pins.commit});
  status.textContent='Compiling verified Balança sources · Paris · via IR…';
  const msg=await compileProject();check(compiled.pinned,'Balança identity mismatch');
  show('deploy');return msg;
}
const labels={BalancaAMM:{a:'Base token · ERC-20',b:'Quote token · 6 decimals',owner:'Owner / Treasury',stop:'Guardian',feed:'Reporter',independent:'Verifier',goal:'Target inventory · atomic',bound:'Max swap · atomic'},
  HedgeMandate:{v:'Reserve / AMM address or $amm',dedicated:'Dedicated hedge account',observer:'Reconciler'}};
function formArgs(){
  const a=compiled?.all[contracts.value];
  args.replaceChildren();if(!a)return;
  alias.value=a.name==='BalancaAMM'?'amm':a.name==='HedgeMandate'?'hedge':a.name;
  for(const [i,param] of (a.abi.find(x=>x.type==='constructor')?.inputs||[]).entries()){
    const label=(compiled.pinned?labels[a.name]?.[param.name]:null)||param.name||'Argument '+i;
    const el=field(args,'arg'+i,label+' · '+param.type);
    el.placeholder=param.type.includes('[')||param.type.startsWith('tuple')?'JSON array':param.type==='address'?'0x… or $alias':'exact value';
    if(compiled.pinned && a.name==='BalancaAMM' && i<2){
      const pair=tokens[active().chainIdDec];
      el.value=(i===0?pair?.wrapped||pair?.whype||pair?.eurc:pair?.usdc)||'';
    }
    if(compiled.pinned && a.name==='HedgeMandate' && i===0)el.value='$amm';
  }
  if(!a.deployable)note(args,'No creation bytecode. ReserveVault is inherited by BalancaAMM. Interfaces and abstract contracts cannot be deployed separately.');
}
function parsePlan(){const plan=JSON.parse(queue.value);planCheck(plan,ready().all);return plan;}
function formValues(a){
  const inputs=a.abi.find(x=>x.type==='constructor')?.inputs||[];
  return [...args.querySelectorAll('input')].map((f,i)=>{
    const v=f.value.trim(),type=inputs[i].type;
    check(v || type==='string','Fill every constructor argument');
    if(type==='bool'){check(['true','false'].includes(v),'Use true or false');return v==='true';}
    if(type.includes('[')||type.startsWith('tuple'))return JSON.parse(v);
    return v;
  });
}
function appendStep(){
  const a=ready().all[contracts.value];check(a?.deployable,'Select a deployable contract');
  const values=formValues(a);
  const next=[...JSON.parse(queue.value),{alias:alias.value.trim(),contract:a.id,args:values}];
  planCheck(next,compiled.all);steps=next;queue.value=json(steps);
  if(compiled.pinned && a.name==='BalancaAMM'){contracts.value='HedgeMandate.sol:HedgeMandate';formArgs();}
  return 'Step added · dependencies resolve in the listed order';
}
function review(){
  if(!compiled){security.textContent='No build yet. Static reports require an exact build.';return;}
  const {meta,all,lines,input}=compiled;
  const report={build:meta,compilerDiagnostics:lines,dependencies:Object.keys(input.sources).filter(path=>path.startsWith('@')),
    checks:'Compiler estimates and ABI inventory only. Permissions require manual review. AI has not audited this build.',
    localIntegration:cycleEvidence||'Not executed for this build',
    nativeTools:'Foundry and Slither run outside this browser. See the branch security report.',
    contracts:Object.values(all).filter(a=>!a.file.startsWith('@')).map(a=>({
      contract:a.id,mutableMethods:a.abi.filter(x=>x.type==='function'&&['nonpayable','payable'].includes(x.stateMutability)).map(x=>x.name),
      roleGetters:a.abi.filter(x=>x.type==='function' && /owner|guardian|admin|reporter|operator|verifier|treasury|reconciler/i.test(x.name)).map(x=>x.name),
      storage:a.storageLayout?.storage,gas:a.evm.gasEstimates,immutableReferences:a.evm.deployedBytecode.immutableReferences
    }))};
  security.textContent=json(report);
}
async function lab(op){
  const {all,pinned}=ready();
  if(op==='demo')check(pinned,'Load the pinned Balança project to run the demo.');
  const starting=['demo','deploy'].includes(op);
  if(starting){clearLocal();worker?.terminate();worker=new Worker('/studio/lab-worker.js',{type:'module'});lastLab=null;}
  const w=worker;check(w,'Start a local deployment first');
  const data={op,artifacts:starting?all:undefined,steps:op==='deploy'?parsePlan():undefined,
    count:Number(labCount.value),balance:funding.value,sequence:op==='run'?JSON.parse(sequence.value):undefined,
    alias:slotAlias.value,slot:slotNumber.value};
  const result=await new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>{w.terminate();reject(Error('Local EVM time limit'));},45000);
    w.onerror=e=>{clearTimeout(timeout);reject(Error(e.message||'Local EVM failed'));};
    w.onmessage=e=>{clearTimeout(timeout);resolve(e.data);};w.postMessage(data);
  });
  check(w===worker,'Project changed');
  check(!result.error,result.error);
  lastLab=result;
  if(starting){
    options(labAlias,result.records.map(r=>[r.alias,r.alias+' · '+r.contract]));
    if(result.records.some(r=>r.alias==='amm'))labAlias.value='amm';
    localMethods();
    if(op==='demo')cycleEvidence=result.output.result;
  }
  labLog.textContent=json(result);review();renderRegistry();
  return result.output?.result||'Local EVM · '+op+' completed';
}

import {tokens,probe,hyperRead,writer,blockPolicy} from './networks.js';
const checkWallet=()=>{
  check(window.ethereum?.request,'Connect an EVM wallet first');
  check(netSolidityDeployOk(scope()) && !active().chainIdAmbiguous,'Use a unique EVM chain ID for this manager');
  return (method,params=[])=>window.ethereum.request({method,params});
};
function rpc(net){
  let id=0;
  return async(method,params=[])=>{
    const n=++id;
    const r=await fetch(browserRpc(net),{method:'POST',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(12000),
      headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:n,method,params})});
    check(r.ok,'RPC HTTP '+r.status);
    const result=await r.json();
    check(result.id===n && !result.error && 'result' in result,'RPC rejected '+method);
    return result.result;
  };
}
const records=()=>saved('records').filter(r=>r.chainId===active().chainIdDec);
function record(r){
  const prior=records().find(x=>x.address.toLowerCase()===r.address.toLowerCase()&&x.transactionHash);
  check(!prior||prior.transactionHash.toLowerCase()===r.transactionHash?.toLowerCase(),'Conflicting stored receipt');
  save('records',[r,...saved('records').filter(x=>x.chainId!==r.chainId||x.address!==r.address)]);
  renderRegistry();
}
function renderRegistry(){
  const pending=store.list().filter(s=>s && s.intent.chainId===active().chainIdDec && !['Finalized','confirmed','Rejected'].includes(s.status));
  const publicRows=records().map(({abi,...r})=>({...r,abiItems:abi.length}));
  registry.textContent=json({network:active().label,operations:journal(localStorage,active().chainIdDec),transactionsToResume:pending,attempts:store.list().filter(s=>s?.chainId===active().chainIdDec).map(({record,intent,...proof})=>proof),contracts:publicRows,local:lastLab?.records||[]});
}
let publicBuild,progress=()=>{},watching=false,watchEpoch=0;
const lock=(key,fn)=>navigator.locks.request(key,fn);
async function pinnedBuild(){
 if(compiled?.pinned)return compiled;
 if(!publicBuild)publicBuild=recoveryBuild().catch(e=>{publicBuild=null;throw e;});
 return publicBuild;
}
// Balance refresh is independent from permission to repeat an operation.
const refreshed=new Set();
async function refreshIncluded(net,current){
 if(!account||!current())return;
 const owner=account.toLowerCase(),call=rpc(net);
 const rows=journal(localStorage,net.chainIdDec).filter(s=>!s.final&&s.hash&&
    s.tx.from.toLowerCase()===owner&&!refreshed.has(net.chainIdDec+':'+s.hash));
 if(!rows.length)return;
 await checkChain(call,net);
 for(const s of rows.slice(0,4)){
   if(!current()||account?.toLowerCase()!==owner)return;
   const r=await call('eth_getTransactionReceipt',[s.hash]);
   if(!r||r.transactionHash!==s.hash||r.from?.toLowerCase()!==owner||!['0x0','0x1'].includes(r.status))continue;
   const b=await call('eth_getBlockByNumber',[r.blockNumber,false]);
   if(current()&&account?.toLowerCase()===owner&&b?.hash&&b.hash===r.blockHash){
     await refreshBalance();refreshed.add(net.chainIdDec+':'+s.hash);
   }
 }
}
async function watch(){
 if(watching||busy||document.hidden||!initialized||!navigator.locks)return;
 const net=active(),epoch=watchEpoch;
 const current=()=>active()===net&&epoch===watchEpoch;
 watching=true;
 try{
  const pending=store.list().filter(s=>s?.attemptId&&s.chainId===net.chainIdDec&&!s.final&&s.status!=='Rejected');
  for(const s of pending){
   if(!current()||busy)break;
   try{
    const p=s.intent.projectId===v4?await pinnedBuild():compiled;
    if(!current()||!p||p.meta.projectId!==s.intent.projectId)continue;
    const result=await followAttempt({call:rpc(net),net,store,artifacts:p.all,build:p.meta,active:current,lock,onRecord:record},s);
    if(!current())break;
    progress(s.intent,result.status,result.hash,result);
    if(result.inclusion&&s.inclusion!==result.inclusion)refreshBalance();
    if(!busy&&result.final&&status.textContent.includes('checking automatically'))
      status.textContent=result.status+' · '+result.intent.contract+' · review the next step';
   }catch(e){
    if(current())progress(s.intent,'Recovery Required',s.hash,{reason:e.message});
   }
  }
  if(pending.length&&current())renderRegistry();
  await refreshIncluded(net,current);
 }finally{watching=false;}
}
window.addEventListener('cf-network',()=>{watchEpoch++;});
setInterval(()=>watch().catch(()=>{}),15000);
async function deploy(){
  const call=checkWallet(),current=scope(),net=active(),p=ready(),plan=parsePlan(),draft=queue.value;
  for(const step of plan){
    const artifact=p.all[step.contract];
    const entry=treasuryEntry(p.input.sources[artifact?.file]?.content);
    if(entry){
      check(entry.target===artifact.name,'Select the generated Treasury contract. Its helpers are internal dependencies.');
      check(entry.chain===net.chainIdDec,'Treasury project and active network differ. Review and compile on the intended network.');
    }
  }
  const wallet=(await call('eth_accounts'))[0];check(wallet,'Connect wallet using the header');
  check(navigator.locks,'Web Locks is required to prevent competing submissions');
  await checkChain(call,net);
  remember();
  try{
  const result=await deployPlan({
    known:records,onProgress:progress,reserved:nonce=>reserved(localStorage,net.chainIdDec,wallet,nonce),steps:plan,artifacts:p.all,build:p.meta,net,wallet,call,store,onRecord:record,
    active:()=>scope()===current && compiled===p && queue.value===draft,
    lock:(key,fn)=>navigator.locks.request(key,fn),
    confirm:async({step,args,gas,intent,nonce})=>{
      const a=p.all[step.contract];
      if(p.pinned && a.name==='BalancaAMM'){
        check(new Set(args.slice(0,6).map(address)).size===6,'Use six distinct, verified addresses');
        await probe(call,net,args[0],args[1]);
        if(tokens[net.chainIdDec]?.infoURL&&BigInt(gas)>3000000n){
          const policy=await blockPolicy(rpc(net),net,wallet);
          check(policy.enabled,policy.advice);
        }
      }
      check(await matGate([current],{template:'imported',name:a.name,code:canonical(p.input)}),'Review cancelled');
      const review=(a.abi.find(x=>x.type==='constructor')?.inputs||[]).map((x,i)=>(x.name||x.type)+' = '+JSON.stringify(args[i])).join('\n');
      return window.confirm('Deploy '+step.alias+' on '+net.label+' ('+net.chainIdDec+')?\nFrom '+wallet+
        '\nEstimated gas '+gas+' · nonce '+BigInt(nonce)+' · zero native value\n'+review+'\nInit hash '+intent.initCodeHash+
        '\nExperimental. Review roles. Each deployment is independent and spends gas.');
    }
  });
  renderRegistry();return 'Finalized · '+Object.keys(result).join(', ');
  }catch(e){
   // A failed read after submission must never trigger another signature.
   const pending=store.list().find(s=>s?.chainId===net.chainIdDec&&s.intent?.projectId===p.meta.projectId&&
    s.wallet===address(wallet)&&s.hash&&!s.final&&s.status!=='Rejected');
   if(pending&&active()===net&&compiled===p){
     const reason=pending.reason||e.message;
     progress(pending.intent,pending.status,pending.hash,{reason});
     return pending.status+' · '+reason+' · checking automatically, no resend';
   }
   throw e;
  }finally{refreshBalance();setTimeout(()=>watch().catch(()=>{}),2000);}
}
async function recover(hash){
  const call=checkWallet(),net=active(),p=ready(),wallet=(await call('eth_accounts'))[0];
  return recoverAttempt({call,net,wallet,store,artifacts:p.all,build:p.meta,hash,
    lock:(key,fn)=>navigator.locks.request(key,fn),active:()=>active()===net && p===compiled,
    onRecord:r=>{record(r);refreshBalance();},approve:s=>confirm(s.status+' on chain · nonce '+BigInt(s.nonce)+' · '+s.hash+' · allow a new attempt?')});
}
function projectPage(p){
  const top=row(p);
  button(top,'Load Balança · PropAMM',preset,true);
  button(top,'Open deployment wizard',()=>openArea('wizard'));
  button(top,'Load Balança v3',async()=>{
    load({files:await verified('balanca-v3.json','d03c9ef919404c0b9ecf3a741b02e44d8ec4a20e0344b3cdf3d6168bae117fec'),settings:defaults(),version:'0.8.30',revision:'Balança 4af78134'});
    return compileProject();
  });
  button(top,'Load Balança v2',async()=>{
    load({files:await verified('balanca-v2.json','943c66f25280a3e9e85db4ee5f6285530b686e5a0b1adfb1db6a45a9bc1fabff'),settings:defaults(),version:'0.8.30',revision:'Balança 9aaba131'});
    return compileProject();
  });
  button(top,'Load original Balança v1',async()=>{
    load({files:await verified('balanca-v1.json','6bc49ed9ba4fa261bd0452a0cf08d72943b5103b92be6d17f141cd865a193093'),settings:defaults(),version:'0.8.30',revision:'Legacy Balança b51fb871'});
    return compileProject();
  });
  button(top,'Import current builder',()=>{
    check(pendingSource?.code,'Generate a template first');
    load({files:{'Builder.sol':pendingSource.code},version:'0.8.24',settings:{...defaults(),viaIR:false},revision:'Template copy'});
  });
  button(top,'New project',()=>load({files:{'src/Main.sol':'// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\ncontract Main {}\n'},version:'0.8.24'}));
  note(p,'Balança '+pins.commit.slice(0,8)+' · OpenZeppelin 5.4.0 · Paris · optimizer 200 · via IR. The preset replaces the editor. Save your edits first.');
  const imports=panel(p,'Import files, ZIP or public GitHub');
  const file=field(imports,'files','Add .sol files or replace from ZIP / project / Standard JSON','file');
  file.multiple=true;file.accept='.sol,.zip,.json,.toml,.txt';
  button(imports,'Import selected',()=>importFiles(file));
  note(imports,'128 source files · 256 KiB per file · 2 MiB project · 4 MiB ZIP. Scripts and package installers never run.');
  const git=row(imports,'field-grid');
  const repo=field(git,'repo','Public owner/repo','text',pins.repository);
  const ref=field(git,'ref','Branch or commit','text',pins.commit);
  const folder=field(git,'folder','Folder (optional)','text','vault');
  button(imports,'Resolve commit & import',async()=>{const data=await github(repo.value,ref.value,folder.value);load(data);return 'Read from '+data.revision;});
  const edit=row(p,'studio-files');
  const side=row(edit,'studio-tree');
  paths=field(side,'paths','Project files',[]);paths.size=7;paths.onchange=()=>fileView();
  const name=field(side,'path','New file path');name.placeholder='src/Pool.sol';
  button(side,'Add file',()=>{
    const n=name.value.trim();
    files=validate([...Object.entries(files),[n,'']]);invalidate();options(paths,Object.keys(files).sort());fileView(n);name.value='';
  });
  button(side,'Remove file',()=>{
    check(sourceFile && confirm('Remove '+sourceFile+' from the editor?'),'No change');
    delete files[sourceFile];invalidate();options(paths,Object.keys(files));fileView();
  });
  editor=field(edit,'editor','Source · plain text','area');
  editor.oninput=()=>{files[sourceFile]=editor.value;invalidate();revision='Edited locally';origin.textContent=pragmas(files).join(' / ');};
  origin=note(p,'');
  const settingsBox=panel(p,'Compiler & build settings',true);
  form=row(settingsBox,'field-grid');
  settings={
    version:field(form,'version','Solidity',['0.8.24','0.8.30']),evm:field(form,'evm','EVM',['paris','london','berlin','shanghai','cancun','prague']),
    opt:field(form,'opt','Optimizer',['on','off']),runs:field(form,'runs','Optimizer runs','number','200'),
    ir:field(form,'ir','Via IR',['on','off']),hash:field(form,'metadata','Metadata hash',['ipfs','bzzr1','none']),
    maps:field(form,'maps','Remappings · one per line','area')
  };
  form.oninput=()=>invalidate();
  button(settingsBox,'Apply Foundry defaults',()=>{
    check(files['foundry.toml'],'Add foundry.toml at the project root first');
    const f=foundry(files);configure(f.settings,f.version||settings.version.value);invalidate();
    return 'Applied the displayed profile.default settings. Review before compiling.';
  });
  const build=row(p);
  button(build,'Compile project',compileProject,true);
  button(build,'Export Standard JSON',async()=>download('standard-input.json',standard(files,config(),await dependencies())));
  button(build,'Export project',()=>download('contractforge-project.json',project()));
  button(build,'Review contracts',()=>{ready();show('deploy');});
  diagnostic=output(p);info=output(p);
  const h=panel(p,'Version history · this browser');
  versions=field(h,'versions','Saved projects',[]);versionList();
  const controls=row(h);
  button(controls,'Save version',remember);
  button(controls,'Restore selected',()=>{
    const x=saved('history')[Number(versions.value)];check(x,'Save a version first');load(x);
    if(x.network===scope())queue.value=x.plan||'[]';return 'Restored · recompile to verify artifacts';
  });
}
function deployPage(p){
  title(p,'Balança PropAMM');
  note(p,'Preset · Solidity 0.8.30 · Paris · via IR · OpenZeppelin 5.4.0 · '+ pins.commit.slice(0,8));
  const quick=row(p);
  button(quick,'Compile & simulate Balança',async()=>{
    await preset();const message=await lab('demo');show('deploy');
    return 'Test Lab only · '+message;
  },true);
  button(quick,'Guided deployment',()=>navigateTo('installation'));
  button(quick,'Contract registry',()=>navigateTo('registry'));
  title(p,'PropAMM & contract plan');
  note(p,'Choose the deployment contract. Use $alias for earlier deployments. The Balança vault is inherited. Its risk checks are in the AMM. The wizard configures recovery, inventory and mandate limits after creation.');
  const controls=row(p);
  button(controls,'Load Balança · PropAMM',preset);
  button(controls,'Use registered tokens',async()=>{
    const net=active(),t=tokens[net.chainIdDec],fields=args.querySelectorAll('input');
    check(ready().pinned && contracts.value==='BalancaAMM.sol:BalancaAMM' && t,'Choose the Balança AMM on a supported network');
    const base=fields[0].value||t.wrapped||t.whype||t.eurc;check(base,'Enter a verified base token address first');
    const evidence=await probe(rpc(net),net,base,t.usdc);
    check(active()===net,'Network changed');
    fields[0].value=base;fields[1].value=t.usdc;
    return 'Block '+evidence.block+' · base '+evidence.decimals+' decimals · quote 6 decimals';
  });
  const grid=row(p,'field-grid');
  contracts=field(grid,'contracts','Contract / source',[]);contracts.onchange=formArgs;
  alias=field(grid,'alias','Deployment alias');args=row(p,'field-grid');
  const edit=row(p);
  button(edit,'Append step',appendStep,true);
  button(edit,'Reset plan',()=>{steps=[];queue.value='[]';});
  button(edit,'Test locally',()=>show('lab'));
  queue=field(p,'plan','Ordered plan · editable JSON','area','[]');
  note(p,'Each step is simulated and signed separately. A pending transaction pauses the plan. Resume checks receipts and code before continuing. Keep this origin and wallet for recovery.');
  const actions=row(p);
  button(actions,'Review & deploy / resume',deploy,true);
  button(actions,'Open registry',()=>openArea('registry'));
  const adapters=panel(p,'Network adapters · read-only');
  const market=field(adapters,'market','HyperEVM perpetual asset','text','ETH');
  const result=output(adapters);
  button(adapters,'Read L1 oracle & mark',async()=>{const net=active();const data=await hyperRead(net,rpc(net),market.value);check(active()===net,'Network changed');result.textContent=json(data);});
  button(adapters,'Check CoreWriter code',async()=>{const net=active();const data=await writer(net,rpc(net));check(active()===net,'Network changed');result.textContent=json(data);});
  note(adapters,'HyperEVM reads only. Elysium EL1Read and ElysiumCoreWriter have no approved ABI in this revision. No action is sent to HyperCore.');
}
// Only encode functions present on the selected local instance. No provider or wallet.
function clearLocal(){
  cycleEvidence=null;lastLab=null;
  options(labAlias,[]);options(labMethod,[]);callFields.replaceChildren();
}
function localInterface(){
  const instance=lastLab?.records.find(x=>x.alias===labAlias.value);
  check(instance,'Deploy locally first');
  return new ethers.utils.Interface(ready().all[instance.contract].abi);
}
function localMethods(){
  const abi=localInterface();
  options(labMethod,Object.keys(abi.functions).sort());
  localFields();
}
function localFields(){
  callFields.replaceChildren();
  if(!labMethod.value)return;
  const fn=localInterface().getFunction(labMethod.value);
  let index=0;
  const render=param=>{
    if(param.baseType==='tuple'){
      const children=param.components.map(render);
      return ()=>children.map(read=>read());
    }
    const input=field(callFields,'param'+index++, (param.name||'Argument')+' · '+param.type,param.type==='bool'?['true','false']:'text');
    input.placeholder=param.baseType==='array'?'JSON array':param.type==='address'?'0x… or $alias':'exact value';
    return ()=>{
      const value=input.value.trim();
      check(value || param.type==='string','Complete the ABI parameters');
      return param.type==='bool'?value==='true':param.baseType==='array'?JSON.parse(value):value;
    };
  };
  const readers=fn.inputs.map(render);
  callFields.read=()=>readers.map(read=>read());
}
function localCallBuilder(p){
  const box=panel(p,'Build a local call from the ABI');
  note(box,'Run a local deployment first. All values are in atomic units. Use the actor index from the accounts list. Only Run sequence executes these calls in the local EVM.');
  const controls=row(box,'field-grid');
  labAlias=field(controls,'localAlias','Instance',[]);labAlias.onchange=localMethods;
  labMethod=field(controls,'method','Function',[]);labMethod.onchange=localFields;
  actor=field(controls,'actor','Actor index','number','0');
  expected=field(controls,'expect','Expected result',['success','revert']);
  callFields=row(box,'field-grid');
  const bar=row(box);
  button(bar,'Clear sequence',()=>{sequence.value='[]';});
  button(bar,'Append local call',()=>{
    const abi=localInterface(),fn=abi.getFunction(labMethod.value),values=callFields.read();
    const list=JSON.parse(sequence.value),index=Number(actor.value);
    check(Array.isArray(list)&&list.length<100,'Maximum 100 calls');
    check(actor.value!=='' && Number.isInteger(index)&&lastLab.accounts[index],'Choose an existing local actor');
    const refs=Object.fromEntries(lastLab.records.map(x=>[x.alias,x.address]));
    abi.encodeFunctionData(fn,resolveArgs(values,refs));
    sequence.value=json([...list,{alias:labAlias.value,method:labMethod.value,args:values,actor:index,expectRevert:expected.value==='revert'}]);
    return 'Added '+fn.name+' to the local sequence';
  });
}
function labPage(p){
  title(p,'Local Test Lab');
  note(p,'Disposable accounts · chain 31337 · no wallet or RPC. The Balança demo loads two mock tokens, the AMM and its hedge mandate. It tests custody, role separation, swap, replay, reentrancy and a simulated hedge report.');
  const controls=row(p);
  button(controls,'Run Balança cycle',async()=>{if(!compiled?.pinned)await preset();show('lab');return lab('demo');},true);
  button(controls,'Deploy current plan locally',()=>lab('deploy'));
  const grid=row(p,'field-grid');
  labCount=field(grid,'count','Local accounts','number','9');funding=field(grid,'fund','Native units / account','text','100');
  localCallBuilder(p);
  sequence=field(p,'calls','Calls · zero-based actor · JSON array','area',json([{alias:'amm',method:'exposure',args:[],actor:0}]));
  const run=row(p);
  for(const [op,label] of [['run','Run sequence'],['snapshot','Snapshot'],['revert','Revert to snapshot']])button(run,label,()=>lab(op));
  const inspect=row(p,'field-grid');
  slotAlias=field(inspect,'instance','Alias','text','amm');slotNumber=field(inspect,'slot','Storage slot','text','0');
  button(p,'Inspect storage & balances',()=>lab('inspect'));
  note(p,'Optional Anvil fork · in a local checkout run npm run test:studio:fork from tests/. It uses Elysium Testnet state on an isolated chain.');
  labLog=output(p);
}

function registryPage(p){
  title(p,'Contract Registry');
  note(p,'Records and transaction history are local to this browser. Compile the exact project before importing a manifest. Public exports include only verified creations from the selected network and build.');
  const controls=row(p);
  button(controls,'Refresh records',renderRegistry);
  const market=field(p,'marketFilter','Market address · optional, export one AMM and its mandate');
  button(controls,'Export manifest',async()=>{
    const p=ready(),net=active();
    let list=records().filter(r=>r.projectId===p.meta.projectId && r.transactionHash && r.verificationStatus==='receipt-and-runtime');
    if(market.value.trim()){
      const selected=address(market.value.trim());
      list=list.filter(r=>r.contractName==='BalancaAMM'&&r.address===selected ||
        r.contractName==='HedgeMandate'&&address(r.constructorArguments[0])===selected);
      check(list.some(r=>r.contractName==='BalancaAMM'),'Unknown AMM for this build');
    }
    check(list.length,'No verified deployments for this build');
    const data=manifest(list);await importManifest(data,net,p.all,p.meta,rpc(net));
    check(active()===net && compiled===p,'Context changed');download('deployment-manifest.json',data);
  },true);
  const imported=field(p,'manifest','Import deployment manifest','file');imported.accept='.json';
  button(p,'Verify & import',async()=>{
    const f=imported.files[0],p=ready(),net=active();check(f && f.size<=limits.archive,'Select a manifest up to 4 MiB');
    const accepted=await importManifest(JSON.parse(await f.text()),net,p.all,p.meta,rpc(net));
    check(active()===net && compiled===p,'Context changed');accepted.forEach(record);return 'Verified '+accepted.length+' deployments';
  });
  const manual=panel(p,'Existing contract · no deployment');
  const addr=field(manual,'address','Address');
  const abi=field(manual,'abi','ABI JSON · optional if compiled','area');
  button(manual,'Read on-chain code & register',async()=>{
    const net=active(),call=rpc(net),a=address(addr.value);await checkChain(call,net);
    const code=await call('eth_getCode',[a,'latest']);check(code!=='0x' && net===active(),'Missing runtime or network changed');
    const selected=compiled?.all[contracts.value],i=abi.value.trim()?JSON.parse(abi.value):selected?.abi;
    check(Array.isArray(i),'Provide an ABI');new ethers.utils.Interface(i);
    check(!records().some(x=>x.address===a && x.transactionHash),'Preserving an existing receipt');
    record({contractName:abi.value.trim()?'Imported':selected.name,address:a,abi:i,chainId:net.chainIdDec,network:net.label,
      environment:net.isMainnet?'mainnet':'testnet',verificationStatus:'observed code only · ABI unverified',
      runtimeBytecodeHash:hashCode(code),explorerURL:net.explorer+'/address/'+a});
  });
  const tx=field(manual,'receipt','Existing creation transaction hash');
  button(manual,'Verify creation with constructor form',async()=>{
    const p=ready(),net=active(),call=rpc(net),a=p.all[contracts.value],h=tx.value.trim();
    const transaction=await call('eth_getTransactionByHash',[h]);check(transaction,'Unknown transaction');
    const values=formValues(a);
    const id=await identity(p.meta,a,values,net.chainIdDec,transaction.from);
    const r=await inspectReceipt(call,net,a,id,h);
    check(r && await finalizedRecord(call,net,r) && net===active() && compiled===p,'Finality unavailable or context changed');record(r);
  });
  button(manual,'Resolve interrupted submission',()=>recover(tx.value.trim()));
  const book=panel(p,'Order book adapter · read only');
  const bookAddress=field(book,'book','Contract address');
  const adapter=field(book,'adapter','ABI version',['mixed-v2','mixed-v1','stable-v1']);
  const order=field(book,'order','Order ID','text','0');const preview=output(book);
  button(book,'Read order',async()=>{
    const net=active(),call=rpc(net),v=adapter.value,id=order.value,to=address(bookAddress.value);
    await checkChain(call,net);const tag=await call('eth_blockNumber',[]);
    const i=new ethers.utils.Interface(['function orders(uint256) view returns (address,uint256,uint256'+(v==='stable-v1'?',bool':'')+')',
      'function settlements(uint256) view returns (uint256,uint256,uint256,uint256)','function BOOK_VERSION() view returns(uint256)']);
    const read=async (name,a)=>i.decodeFunctionResult(name,await call('eth_call',[{to,data:i.encodeFunctionData(name,a)},tag]));
    if(v==='mixed-v2')check((await read('BOOK_VERSION',[]))[0].eq(2),'Not v2');
    const timestamp=v==='mixed-v2'?(await call('eth_getBlockByNumber',[tag,false])).timestamp:null;
    const r=orderAdapter(v,await read('orders',[id]),v==='mixed-v2'?await read('settlements',[id]):null,timestamp);
    check(net===active(),'Network changed');preview.textContent=json(r);
  });
  const recovery=panel(p,'Recover a post-deployment operation');
  note(recovery,'Use the original browser and owner wallet. No signing. Leave the hash empty to locate a mined transaction by nonce.');
  const chosen=field(recovery,'recover-op','Saved operation',[]);
  const replacement=field(recovery,'recover-hash','Original or replacement hash · optional');
  function list(){
    options(chosen,journal(localStorage,active().chainIdDec).map(r=>[r.key,r.op+' · '+(r.status||'legacy')+' · '+r.tx.from+' · nonce '+(r.nonce==null?'unknown':BigInt(r.nonce))]));
  }
  recovery.ontoggle=list;
  button(recovery,'Refresh saved operations',list);
  button(recovery,'Recover operation without signing',async()=>{
    const net=active(),s=journal(localStorage,net.chainIdDec).find(r=>r.key===chosen.value);
    check(s,'Select a saved operation on this network');
    const result=await operation({storage:localStorage,mode:'recover',net,op:s.op,tx:s.tx,hint:replacement.value,
      call:checkWallet(),context:()=>check(active()===net,'Network changed'),lock:(k,f)=>navigator.locks.request(k,f)});
    renderRegistry();list();refreshBalance();return result;
  });
  registry=output(p);
}
function init(){
  if(initialized)return;
  root.replaceChildren();netLabel=note(root,'');
  const nav=row(root);tabs={};sections={};
  status=note(root,'');status.setAttribute('role','status');status.id='cf-status';
  for(const [key,label] of Object.entries({project:'Project',wizard:'Deployment Wizard',deploy:'PropAMM & Deploy',lab:'Test Lab',security:'Security Center',registry:'Registry'})){
    const b=add(nav,node('button','btn btn-ghost',label));b.type='button';b.id='cf-tab-'+key;b.onclick=()=>openArea(key);
    tabs[key]=b;sections[key]=row(root,'studio-page');sections[key].hidden=true;
  }
  projectPage(sections.project);deployPage(sections.deploy);labPage(sections.lab);registryPage(sections.registry);
  progress=mountWizard(sections.wizard,{busy:()=>busy,store,pinnedBuild,status,panel,openArea,row,field,note,button,output,active,rpc,ready,preset,lab,show,deploy,records,download,checkWallet,record,
    tested:()=>!!cycleEvidence,pinned:()=>compiled?.pinned,plan:items=>{queue.value=json(items);}});
  title(sections.security,'Security Center');
  note(sections.security,'Executed outputs only. Review storage, estimated gas and privileged methods. AI feedback is separate in Auditor. A successful compile or simulation is not an audit.');
  security=output(sections.security);
  initialized=true;setTimeout(()=>watch().catch(()=>{}),500);network();configure();fileView('');show('project');
}
host.addEventListener('toggle',()=>{if(host.open)init();});
window.addEventListener('cf-network',network);
for(const link of document.querySelectorAll('[data-studio]'))link.onclick=e=>{
  e.preventDefault();navigateTo('swap');host.open=true;init();
  show(link.dataset.studio==='auditor'?'security':link.dataset.studio);
  host.scrollIntoView({block:'start'});
};
window.addEventListener('cf-section',e=>openSection(e.detail));
openSection(document.querySelector('.nav-item.active')?.dataset.section);
if(location.pathname==='/swap' && location.hash==='#workspace'){
  host.open=true;init();requestAnimationFrame(()=>host.scrollIntoView({block:'start'}));
}

if(location.pathname==='/solidity-workspace' && new URLSearchParams(location.search).get('tab')==='security'){
  init();show('security');
}
