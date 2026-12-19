import {check,canonical,sha} from './project.js';
import {address,creation,identity,inspectReceipt,verifyRuntime,checkChain,json,manifest,finality} from './deployment.js';
import {probe,tokens,blockPolicy} from './networks.js';

export function units(text,decimals){
 check(Number.isInteger(decimals)&&decimals>=0&&decimals<=18,'Validate token precision first');
 check(typeof text==='string' && /^\d{1,40}(?:\.\d{1,18})?$/.test(text),'Use positive decimal units and a decimal point');
 const [whole,fraction='']=text.split('.');
 check(fraction.length<=decimals,'Too many fractional digits');
 const amount=BigInt(whole+fraction.padEnd(decimals,'0'));
 check(amount<2n**128n,'Amount exceeds uint128');return amount.toString();
}
const code='BalancaAMM.sol:BalancaAMM',mandate='HedgeMandate.sol:HedgeMandate';
const roles={owner:'Owner / Treasury',guardian:'Guardian and initial witness',feed:'Reporter',verifier:'Verifier',backup:'Recovery admin',dedicated:'Dedicated hedge account',observer:'Reconciler',operator:'Operator'};
const risk={goal:'Inventory target',bound:'Max swap',floor:'Inventory floor',ceiling:'Inventory ceiling',gross:'Gross base limit',skew:'Max inventory deviation',daily:'Daily swap volume',position:'Max hedge position',residual:'Max residual after hedge',margin:'Minimum margin · USDC',hedges:'Daily hedge volume',cap:'Order cap',expiry:'Mandate expiry · UTC ISO 8601'};
export function mountWizard(p,ui){
 const {row,field,note,button,output,active,rpc,ready,preset,lab,show,deploy,records,download,checkWallet,record}=ui;
 const heading=note(p,'Balança · deployment and reserve setup. Only the wallet can sign. All amounts below use human units.');
 const inputs={};let verification,reviewed,compiledId;
 function group(text,list){
  note(p,text);
  const grid=row(p,'field-grid');
  for(const [key,name] of Object.entries(list))inputs[key]=field(grid,'wiz-'+key,name);
 }
 const choice=field(p,'wiz-chain','1 · Network',Object.entries(NETWORKS).filter(([,n])=>tokens[n.chainIdDec]).map(([k,n])=>[k,n.label]));
 const selected=()=>NETWORKS[choice.value];
 const key=()=> 'cf:propamm:public:'+selected().chainIdDec;
 const values=()=>Object.fromEntries(Object.entries(inputs).map(([k,f])=>[k,f.value.trim()]));
 const snapshot=()=>canonical([choice.value,values()]);
 const invalidate=()=>{reviewed=null;};
 function restore(){
  const n=selected(),t=tokens[n.chainIdDec],saved=JSON.parse(localStorage.getItem(key())||'{}');
  verification=null;invalidate();summary.textContent='';
  for(const [k,f] of Object.entries(inputs))f.value=saved[k]||'';
  inputs.base.value=inputs.base.value||t.wrapped||t.whype||'';inputs.quote.value=t.usdc;
  heading.textContent=n.label+' · chain '+n.chainIdDec+' · '+n.gasSymbol+(n.isMainnet?' · real funds':' · test assets')+' · Enter human amounts. Local tests never use these addresses.';
 }
 button(p,'Check HyperEVM block mode',async()=>{
  const n=requireNet(),owner=inputs.owner.value.trim(),policy=await blockPolicy(rpc(n),n,owner);
  if(!policy)return 'Selected network has no HyperEVM block preference';
  summary.textContent=json({owner,...policy,documentation:'https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/dual-block-architecture'});
  return policy.advice;
 });
 const requireNet=()=>{check(selected()===active(),'Apply the selected network first');return active();};
 button(p,'Apply network',async()=>{
  const n=selected();
  if(active()!==n){
   if(n.isMainnet)check(await confirmMainnet(n.label),'Network change cancelled');
   activeNetwork=choice.value;renderNetBar();updateSideNet();
   if(account)await switchWalletNetwork();
  }
  return n.label+' · review wallet chain before signing';
 });
 group('2 · Base asset and quote asset',{base:'Base ERC-20',quote:'USDC · registered address'});
 inputs.quote.readOnly=true;
 async function validate(){
  const n=requireNet(),v=values();
  const evidence=await probe(rpc(n),n,v.base,v.quote);
  check(n===requireNet()&&v.base===values().base,'Token or network changed');
  verification={...evidence,base:v.base,chain:n.chainIdDec};
  return 'Validated at block '+evidence.block+' · base '+evidence.decimals+' decimals · quote 6 decimals';
 }
 button(p,'3 · Validate pair',validate);
 group('4 · Public addresses only',roles);
 group('5 · Risk limits in base units, except margin and expiry',risk);
 group('Reserve amounts for step 13',{baseCapital:'Base allocation',usdCapital:'USDC allocation'});
 const actions=row(p);
 button(actions,'Save public draft',()=>{
   const v=values();for(const k of ['base','quote',...Object.keys(roles)])if(v[k])address(v[k]);
   for(const k of Object.keys(v))if(!['base','quote',...Object.keys(roles)].includes(k)&&v[k])
     check(k==='expiry'?/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?Z$/.test(v[k]):/^\d{1,40}(\.\d{1,18})?$/.test(v[k]),'Invalid amount or expiry');
   localStorage.setItem(key(),JSON.stringify(v));return 'Saved in this browser for '+selected().label;
 });
 button(actions,'Restore draft',restore);
 button(actions,'6 · Compile Balança',async()=>{const msg=await preset();compiledId=ready().meta.projectId;show('wizard');return msg;},true);
 button(actions,'7 · Run isolated tests',async()=>{
   if(!ui.pinned())await preset();const msg=await lab('demo');show('wizard');
   compiledId=ready().meta.projectId;summary.textContent=msg+' · fixture only. Inspect Test Lab for events and gas.';return msg;
 });
 const summary=output(p);
 function build(){
  const n=requireNet(),v=values(),p=ready();
  check(p.pinned && p.meta.projectId===compiledId,'Compile the pinned Balança build in this wizard');
  check(verification && verification.chain===n.chainIdDec && verification.base===v.base,'Validate this pair before building');
  const addresses=['base','quote',...Object.keys(roles)].map(k=>address(v[k]));
  check(!addresses.includes(ethers.constants.AddressZero)&&new Set(addresses).size===addresses.length,'Use distinct, nonzero token and role addresses');
  const u=k=>units(v[k],k==='margin'||k==='usdCapital'?6:verification.decimals);
  const args=[v.base,v.quote,v.owner,v.guardian,v.feed,v.verifier,u('goal'),u('bound')];
  const limits=['floor','ceiling','gross','skew','daily'].map(u),caps=['position','residual','margin','hedges'].map(u);
  const [low,high,gross,skew,daily]=limits.map(BigInt);
  check(low<=BigInt(args[6])&&BigInt(args[6])<=high&&high<=gross&&skew>0n&&daily>=BigInt(args[7])&&BigInt(args[7])>0n,'Review inventory and volume limits');
  const expiry=Date.parse(v.expiry)/1000;
  check(v.expiry.endsWith('Z')&&Number.isSafeInteger(expiry)&&expiry>Date.now()/1000,'Set a future UTC expiry like 2027-04-01T00:00:00Z');
  check(caps[0]!=='0'&&caps[2]!=='0'&&caps[3]!=='0'&&BigInt(u('cap'))>0n&&BigInt(u('cap'))<=BigInt(caps[0]),'Check margin and position caps');
  return {n,p,v,u,expiry,limits,caps,plan:[{alias:'amm',contract:code,args},{alias:'hedge',contract:mandate,args:['$amm',v.dedicated,v.observer]}]};
 }
 button(actions,'8–9 · Simulate and estimate',async()=>{
   const s=snapshot();await validate();
   const {p,n,v,plan,limits,caps}=build(),call=rpc(n);
   const policy=await blockPolicy(call,n,v.owner);
   if(policy)summary.textContent=json(policy);
   const tx={from:v.owner,data:creation(p.all[code],plan[0].args),value:'0x0'};
   const gas=await call('eth_estimateGas',[tx]).catch(e=>{throw Error(e.message+(policy?' · '+policy.advice:''))});
   if(policy&&!policy.enabled&&BigInt(gas)>3000000n)throw Error(policy.advice);
   const runtime=verifyRuntime(p.all[code],await call('eth_call',[tx,'latest']));
   check(s===snapshot()&&n===active()&&ready()===p,'Draft changed');
   summary.textContent=json({network:n.label,policy,publicDraft:v,init:plan,limits,caps,ammGas:String(BigInt(gas)),runtime,
    mandate:'Depends on the confirmed AMM. Gas and simulation run before its separate signature.'});
   reviewed=s;return 'Simulated · review public addresses and atomic values';
 });
 button(actions,'10 · Review and sign deployment / resume',async()=>{
  const {p,plan,v}=build();
  check(reviewed===snapshot()&&ui.tested(),'Test this build and simulate the current draft first');
  check(address((await checkWallet()('eth_accounts'))[0])===address(v.owner),'Connect the owner wallet');
  check(p===ready()&&reviewed===snapshot(),'Draft changed');
  ui.plan(plan);return deploy();
 });
 async function verify(){
   const {n,p,v,plan}=build(),call=rpc(n),verified=[];
   for(const step of plan){
    const a=p.all[step.contract],args=[...step.args];
    if(step.alias==='hedge')args[0]=verified[0].address;
    const intent=await identity(p.meta,a,args,n.chainIdDec,v.owner);
    const match=records().find(x=>x.deploymentId===intent.deploymentId&&x.chainId===n.chainIdDec);
    check(match,'Verify or resume '+step.alias+' in the deployment plan');
    const r=await inspectReceipt(call,n,a,intent,match.transactionHash);
    check(r&&await finality(call,n,r.deploymentBlock)==='Finalized','Waiting for finality');
    check(active()===n&&p===ready(),'Context changed');record(r);verified.push(r);
   }
   return verified;
 }
 button(actions,'11 · Verify both contracts',async()=>{const result=await verify();summary.textContent=json(result.map(r=>[r.address,r.runtimeBytecodeHash]));return 'Two finalized creations verified';});
 note(p,'12 · Apply the limits and mandate while paused. Resume after reviewing the roles. 13 · Approve exact amounts, then deposit separately. Every operation requires a wallet confirmation.');
 const ops=field(p,'wiz-operation','Operation',['Set guardians','Inventory limits','Hedge limits','Authorize operator','Resume market','Approve base','Deposit base','Approve USDC','Deposit USDC']);
 async function action(send){
   const draft=snapshot(),op=ops.value,{v,n,limits,caps,u,expiry}=build();
   const [amm,h]=await verify(),call=checkWallet(),wallet=address(v.owner);
   const checkContext=async()=>{
     check(draft===snapshot()&&op===ops.value&&active()===n,'Review draft again');
     await checkChain(call,n);check(address((await call('eth_accounts'))[0])===wallet,'Owner wallet required');
   };
   await checkContext();
   const usd=op.endsWith('USDC'),token=usd?v.quote:v.base;
   const [target,method,args]=({
    'Set guardians':[amm,'setGuardians',[v.guardian,v.backup]],'Inventory limits':[amm,'setLimits',limits],
    'Hedge limits':[h,'setRisk',caps],'Authorize operator':[h,'configure',[v.operator,expiry,u('cap')]],'Resume market':[amm,'resume',[]]
   })[op]||[];
   const abi=new ethers.utils.Interface(target?.abi||['function approve(address,uint256) returns(bool)','function allowance(address,address) view returns(uint256)']);
   let tx;
   if(target)tx={to:target.address,data:abi.encodeFunctionData(method,args)};
   else{
    const amount=u(usd?'usdCapital':'baseCapital');check(BigInt(amount)>0n,'Amount required');
    if(op.startsWith('Approve')){
     const allowance=await call('eth_call',[{to:token,data:abi.encodeFunctionData('allowance',[wallet,amm.address])},'latest']);
     check(BigInt(allowance)===0n,'Use or revoke the existing allowance first');
     tx={to:token,data:abi.encodeFunctionData('approve',[amm.address,amount])};
    }else tx={to:amm.address,data:new ethers.utils.Interface(amm.abi).encodeFunctionData('deposit',[token,amount])};
   }
   Object.assign(tx,{from:wallet,value:'0x0',chainId:ethers.utils.hexValue(n.chainIdDec)});
   const key='cf:wizard-tx:'+await sha(canonical(tx));
   return navigator.locks.request('cf:wallet:'+n.chainIdDec+':'+wallet,async()=>{
    await checkContext();
    const stored=JSON.parse(localStorage.getItem(key)||'null');
    if(stored){
     check(stored.hash,'Submission uncertain. Check wallet history before proceeding.');
     const r=await call('eth_getTransactionReceipt',[stored.hash]);
     check(r && (await call('eth_getBlockByNumber',[r.blockNumber,false])).hash===r.blockHash,'Waiting for canonical receipt');
     const level=await finality(call,n,r.blockNumber);
     if(level==='Finalized'&&BigInt(r.status)===0n)localStorage.removeItem(key);
     return level+' · '+(BigInt(r.status)===1n?'included':'reverted')+' · '+stored.hash;
    }
    const gas=BigInt(await call('eth_estimateGas',[tx])).toString();
    const out=await call('eth_call',[tx,'latest']);
    if(op.startsWith('Approve'))check(out==='0x'||BigInt(out)===1n,'Approval failed');
    const text=json({operation:op,network:n.label,gas,owner:wallet,amm:amm.address,token,amounts:v,tx});
    summary.textContent=text;if(!send)return 'Simulation succeeded';
    check(confirm('Sign this transaction? Each operation spends gas.\n'+text),'Cancelled');
    await checkContext();
    localStorage.setItem(key,json({op,tx,at:Date.now()}));
    try{
     const hash=await call('eth_sendTransaction',[tx]);localStorage.setItem(key,json({op,tx,hash}));return 'Submitted · '+hash;
    }catch(e){if(e.code===4001)localStorage.removeItem(key);throw e;}
   });
 }
 const tail=row(p);
 button(tail,'Simulate operation / check receipt',()=>action(false));
 button(tail,'Review and sign operation',()=>action(true));
 button(tail,'14 · Export verified deployment',async()=>download('deployment-manifest.json',manifest(await verify())));
 choice.onchange=restore;
 p.addEventListener('input',invalidate);
 const sync=()=>{if(tokens[active().chainIdDec]&&selected()!==active()){choice.value=activeNetwork;restore();}};
 choice.value=tokens[active().chainIdDec]?activeNetwork:'elysium';
 restore();window.addEventListener('cf-network',sync);
}
