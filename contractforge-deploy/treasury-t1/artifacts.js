import {deploymentDependencies} from './assurance.js';
import {simulateRuntime,preflight,checkBuild,buildSettings} from './preflight.js';
import {decide} from './dialog.js';
// Bind previews and the final signing boundary to the same in-memory build.
const get=id=>document.getElementById(id);
const historyKey='cf:treasury:history:2';
const hash=x=>ethers.utils.id(typeof x==='string'?x:JSON.stringify(x));
const isTreasury=s=>s?.template==='treasury'||s?.template?.startsWith('treasury-')||/ContractForge T[1234](?:\.[123456789])? \| maturity: experimental/.test(s?.code||'');
const advanced=s=>isTreasury(s)&&s.template!=='treasury';
let selected, last, archive=[];
try{const rows=JSON.parse(localStorage.getItem(historyKey)||'[]');if(Array.isArray(rows))archive=rows;}catch{}
function remember(s){
  if(!s?.code||!isTreasury(s))return;
  const id=hash(s.code);
  if(archive[0]?.id===id)return;
  archive.unshift({id,name:s.name,chain:s.chain,code:s.code,when:new Date().toISOString()});
  archive.length=Math.min(archive.length,12);
  try{localStorage.setItem(historyKey,JSON.stringify(archive));}catch{}
}
function clearCache(){
  window.__lastCompiledABI=undefined;
  window.__lastCompiledBytecode=undefined;
  selected=null;
}
export function invalidate(){
  if(!isTreasury(pendingSource))return;
  remember(pendingSource);
  clearCache();
  pendingSource={name:'',code:''};
  pendingCtorArgs=[];
  const store=uiStoreRead();
  if(isTreasury(store.contract)){delete store.contract;uiStoreWrite(store);}
  get('pendingContractLabel').value='Treasury draft · regenerate and compile';
  get('auditContractLabel').value='';
  get('treasuryCode').replaceChildren();
  get('treasuryCode').style.display='none';
  renderCtorArgs();
  if(typeof renderMultiDeployPanel==='function')renderMultiDeployPanel();
}
export function onSelection(){
  if(last===pendingSource)return;
  if(isTreasury(last)||isTreasury(pendingSource)){
    if(pendingSource?.code)remember(last);
    clearCache();
  }
  last=pendingSource;
}
export function archivePanel(p){
  const details=document.createElement('details');
  const header=document.createElement('summary');header.textContent='Previous Treasury sources · read only';
  details.append(header);p.append(details);
  details.ontoggle=()=>{
    if(!details.open)return;
    details.replaceChildren(header);
    for(const item of archive){
      if(typeof item?.code!=='string'||hash(item.code)!==item.id)continue;
      const button=document.createElement('button');button.type='button';button.className='btn btn-ghost';
      button.textContent=item.name+' · '+item.id.slice(0,12)+' · Download';
      button.onclick=()=>{
        const a=document.createElement('a');
        a.download='Archived-'+item.id.slice(2,14)+'.sol';
        a.href=URL.createObjectURL(new Blob([item.code]));a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),1000);
      };
      details.append(button);
    }
    if(details.childElementCount===1)details.append('No previous source in this browser.');
  };
}
export function recordBuild(s,result,display){
  if(pendingSource!==s||s.chain!==NETWORKS[activeNetwork].chainIdDec||result.target!==s.name)throw Error('Treasury selection changed');
  const parent=s.labGovernance?.verifiedBuild;
  const plan={chain:s.chain,parent,operations:s.operations,tokens:s.labTokens,endpoints:s.labEndpoints};
  const b={chain:s.chain,runtimeHash:result.runtimeHash,directoryHash:result.directoryHash,dependencyPlan:hash(plan),template:s.template,target:s.name,source:hash(s.code),abi:hash(result.abi),registryAbi:result.registryAbi?hash(result.registryAbi):undefined,evidenceAbi:result.evidenceAbi?hash(result.evidenceAbi):undefined,bytecode:ethers.utils.keccak256(result.bytecode),
    compiler:result.compilerVersion,compilerSHA256:result.compilerSha256,...buildSettings,initBytes:(result.bytecode.length-2)/2,runtimeBytes:result.runtimeBytes};
  const initSize=b.initBytes+new ethers.utils.Interface(result.abi).deploy.inputs.length*32;
  if(initSize>49152||b.runtimeBytes>24576)throw Error('EVM size limit exceeded · '+initSize+'/49152 creation bytes with arguments · '+b.runtimeBytes+'/24576 runtime bytes. Review the number of assets, unique fee tables and initial roles.');
  if(!ethers.utils.isHexString(b.runtimeHash,32)||!b.runtimeBytes||!b.initBytes||!b.compilerSHA256)throw Error('Incomplete compiler result.');
  checkBuild(b,initSize-b.initBytes);
  const artifact=hash(b);
  if(s.roles)s.verifiedBuild={roles:s.roles,hash:b.runtimeHash,directory:b.directoryHash};
  selected={s,b,plan,artifact,display,version:get('solcVersion').value,code:result.bytecode,abi:result.abi};
  s.facts=[['Source hash',b.source],['Bytecode hash',b.bytecode],['Artifact hash',artifact]];
  window.__lastCompiledABI=result.abi;window.__lastCompiledBytecode=result.bytecode;
  display.textContent='Compiled · Solidity '+b.compiler+' · '+b.runtimeBytes+' runtime bytes · '+(24576-b.runtimeBytes)+' bytes free · '+initSize+' creation bytes including arguments · '+(49152-initSize)+' bytes free · '+(200*b.runtimeBytes)+' gas for principal code deposit only (excludes constructor, transaction and child)\nArtifact '+artifact+'\nSource '+b.source+'\nBytecode '+b.bytecode;
  renderCurrentContract();
  return {...b,artifact,compilerWarnings:(result.warnings||[]).map(w=>w.message),experimental:true,
    status:{generated:true,compiled:true,locallyTested:'unverified',forkTested:'unverified',securityReviewed:'unverified',independentlyAudited:'unverified',deploymentReady:false}};

}
export function reason(s){
  if(!advanced(s))return '';
  if(typeof multichainMode!=='undefined' && multichainMode!=='single')return 'Use a single network for this Treasury build.';
  if(!selected||selected.s!==s||selected.b.source!==hash(s.code)||selected.b.target!==s.name||selected.version!==get('solcVersion').value)
    return 'Generate and compile this Treasury configuration locally before publishing.';
  const {b,plan,abi,artifact,code}=selected;
  if(b.chain!==NETWORKS[activeNetwork].chainIdDec||s.chain!==b.chain)return 'Treasury chain changed.';
  if(hash(b)!==artifact||hash(abi)!==b.abi||ethers.utils.keccak256(code)!==b.bytecode||
    b.template!==s.template||b.dependencyPlan!==hash(plan)||
    hash({chain:s.chain,parent:s.labGovernance?.verifiedBuild,operations:s.operations,tokens:s.labTokens,endpoints:s.labEndpoints})!==b.dependencyPlan)
    return 'Treasury artifact or dependency plan changed. Regenerate and recompile.';
  return '';
}
// Read-only view of this local build. Online identity and constructor simulation
// remain mandatory and are repeated against the selected provider at submission.
export function wizardChecks(){
  if(!advanced(pendingSource))return ['No advanced Treasury selected. Generate and compile the intended contract first.'];
  const blocker=reason(pendingSource);
  if(blocker)return [blocker];
  const {b,plan,artifact,abi,s}=selected;
  const args=new ethers.utils.Interface(abi).deploy.inputs;
  const rows=[
    b.target+' · chain '+b.chain+' · '+b.compiler+' · '+s.capacity,
    'Source '+b.source+' · artifact '+artifact,
    'Runtime '+b.runtimeBytes+' B · creation '+(b.initBytes+args.length*32)+' B including '+(args.length?args.map(x=>x.type+' '+x.name).join(', '):'no constructor arguments'),
    'Dependency plan '+b.dependencyPlan+' · '+plan.tokens.length+' token checks · '+plan.endpoints.length+' service checks'
  ];
  if(b.chain===46623)rows.push('Blocked pending network identity review.');
  if(args.length||s.initialOwner)rows.push(plan.parent?.hash?
    'Required Governance runtime '+plan.parent.hash:'Missing Governance build. Compile A and regenerate B before publishing.');
  rows.push('Pending provider checks · chain identity, gas, constructor data, child identity and runtime. Local compilation grants no financial authorization.');
  return rows;
}
export function publish(){
  if(!advanced(pendingSource))return true;
  if(reason(pendingSource))return false;
  const {b,artifact}=selected;
  if(b.chain===46623){
    decide('Network identity conflict','Legacy Robinhood configuration (46623). Current documentation lists 4663. Local review and export remain available.','Close');
    return false;
  }
  const snapshot=selected;
  decide('Review build','Review '+b.target+' · chain '+b.chain+' · experimental\nSource '+b.source+'\nCreation bytecode '+b.bytecode+'\nArtifact '+artifact+'\nConstructor arguments are reviewed separately in Compile & Deploy. Continue?','Continue').then(ok=>{
    if(ok&&selected===snapshot&&snapshot.s===pendingSource&&!reason(pendingSource)&&!reqBlockReason())deployFromBuffer();
  });
  return false;
}
export function verify(compiled,key,values){
  if(!compiled.treasuryBinding&&!advanced(pendingSource))return;
  if(reason(pendingSource)||!selected||compiled.treasuryBinding!==selected||selected.b.chain!==NETWORKS[key]?.chainIdDec||
    compiled.target!==selected.b.target||selected.code!==compiled.bytecode||hash(compiled.abi)!==selected.b.abi||
    compiled.compilerSha256!==selected.b.compilerSHA256)throw Error('Treasury build changed. Regenerate and recompile.');
  if(selected.b.chain===46623)throw Error('Resolve the Robinhood chain identity conflict before signing.');
  if(values){
    const args=new ethers.utils.Interface(compiled.abi).encodeDeploy(values);
    if(args!==compiled.confirmedArgs||JSON.stringify(ctorSummary())!==compiled.confirmedFields)throw Error('Treasury constructor changed.');
  }
}
window.cfTreasury={onSelection,reason,publish,verify,bind:()=>advanced(pendingSource)?selected:null,
  async preflight(compiled,key,values,signer){
    verify(compiled,key,values);
    const {b,plan}=selected;
    if(compiled.runtimeBytes!==b.runtimeBytes||compiled.compilerVersion!==b.compiler||hash(b)!==selected.artifact)
      throw Error('Treasury compiler output changed.');
    const data=ethers.utils.hexConcat([compiled.bytecode,compiled.confirmedArgs]);
    if(hash(plan)!==b.dependencyPlan)throw Error('Treasury dependency plan changed.');
    const dependencies=await deploymentDependencies(plan,values[0]||selected.s.initialOwner,signer.provider);
    if(compiled.dependencyPin && compiled.dependencyPin!==dependencies)throw Error('Dependency changed during confirmation.');
    compiled.dependencyPin=dependencies;
    const result=await preflight(b,NETWORKS[key],signer.provider,await signer.getAddress(),data);
    await simulateRuntime(signer.provider,await signer.getAddress(),data,result.gas,b.runtimeHash);
    if(await deploymentDependencies(plan,values[0]||selected.s.initialOwner,signer.provider)!==dependencies)
      throw Error('Dependency changed during simulation.');
    verify(compiled,key,values);
    return {...result,dependencies};
  },
  archivePanel,guarded:isTreasury};
