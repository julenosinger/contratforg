import {operation} from './operations.js';
import {check,canonical} from './project.js';
import {address,creation,identity,inspectReceipt,verifyRuntime,checkChain,json,manifest,finality} from './deployment.js';
import {probe,tokens,blockPolicy,hyperRead} from './networks.js';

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
const risk={goal:'Inventory target',bound:'Max swap',floor:'Inventory floor',ceiling:'Inventory ceiling',gross:'Gross base limit',skew:'Max inventory deviation',daily:'Daily swap volume',position:'Max hedge position',residual:'Residual exposure limit',margin:'Minimum margin · USDC',hedges:'Daily hedge volume',cap:'Order cap',expiry:'Mandate expiry · UTC ISO 8601'};
const help={
 base:'Reserve asset. WHYPE uses 18 decimals. Arc defaults to EURC with 6 decimals. Validate before use.',quote:'Registered USDC token, 6 decimals. Do not use the native balance.',
 owner:'Deploys, funds and withdraws reserves. Controls limits, roles and resumption.',
 guardian:'Pauses the market and witnesses the first Hyperliquid account observation. Cannot withdraw capital.',
 feed:'Publishes observations for pricing and liquidity.',verifier:'Independently attests a reference price and time.',
 backup:'Participates in recovery of treasury control while paused.',
 dedicated:'Separate account for hedge execution. Only this account signs its orders.',
 observer:'Confirms position and margin from a separate L1Read observation. Records witnessed fills, fees and funding.',
 operator:'Proposes risk-reducing hedges within the authorized limits and expiry.',
 goal:'Desired base reserves. Inventory deviation is measured from this target.',
 bound:'Largest single swap in base tokens.',floor:'Minimum base reserves after a swap or withdrawal.',
 ceiling:'Maximum base reserves, including deposits.',gross:'Absolute base exposure before any hedge credit.',
 skew:'Maximum distance from target after a swap.',daily:'Total swap size allowed per UTC day.',
 position:'Maximum absolute reported hedge position in base tokens.',
 residual:'Gross reserves plus the signed reported position while both observations remain current. Outside this limit each swap must reduce the absolute residual.',
 margin:'Minimum free margin in USDC. Deficits restrict new risk.',
 hedges:'Sum of proposed hedge sizes per UTC day, in base tokens.',cap:'Largest single hedge request, in base tokens.',
 expiry:'Last authorization boundary in UTC, e.g. 2027-04-01T00:00:00Z.',
 baseCapital:'Base tokens to deposit from treasury after approval.',usdCapital:'USDC to deposit from treasury after approval.'
};
export function mountWizard(p,ui){
 const {row,field,note,button,output,active,rpc,ready,preset,lab,show,deploy,records,download,checkWallet,record}=ui;
 const {panel,openArea}=ui;
 const heading=note(p,'Balança · deployment and reserve setup. Only the wallet can sign. All amounts below use human units.');
 const inputs={};let verification,reviewed,compiledId;
 const actions=row(p);
 const setup=panel(p,'1–3 · Network and trading pair',true);
 const limitsPanel=panel(p,'4–5 · Public roles and risk limits');
 const test=panel(p,'6–9 · Compile, test and simulate');
 const review=panel(p,'10–11 · Deploy and verify');
 const manage=panel(p,'12–14 · Configure, fund and export');
 const stages=[setup,limitsPanel,test,review,manage];
 const progress=note(p,'');
 progress.classList.add('wizard-feedback');
 new MutationObserver(()=>{
  progress.textContent=ui.status.textContent;
  progress.classList.toggle('warning',progress.textContent.startsWith('Stopped'));
 }).observe(ui.status,{childList:true});
 const pairLabel=note(setup,'');
 function go(next){
   for(const el of stages)el.open=el===next;
   next.querySelector('summary').focus();next.scrollIntoView({block:'start'});
 }
 function group(parent,text,list){
  note(parent,text);
  const grid=row(parent,'field-grid');
  for(const [key,name] of Object.entries(list)){
    const input=inputs[key]=field(grid,'wiz-'+key,name);
    const desc=note(input.parentNode,help[key]);desc.id=input.id+'-hint';input.setAttribute('aria-describedby',desc.id);
    input.maxLength=key==='expiry'?20:66;
    if(!roles[key]&&!['base','quote','expiry'].includes(key))input.inputMode='decimal';
  }
 }
 const choice=field(setup,'wiz-chain','1 · Network',Object.entries(NETWORKS).filter(([,n])=>tokens[n.chainIdDec]).map(([k,n])=>[k,n.label]));
 const selected=()=>NETWORKS[choice.value];
 const key=()=> 'cf:propamm:public:'+selected().chainIdDec;
 const values=()=>Object.fromEntries(Object.entries(inputs).map(([k,f])=>[k,f.value.trim().replace(",",".")]));
 const snapshot=()=>canonical([choice.value,values()]);
 const invalidate=()=>{reviewed=null;summary.textContent='';};
 function restore(){
  const n=selected(),t=tokens[n.chainIdDec],saved=JSON.parse(localStorage.getItem(key())||'{}');
  verification=null;invalidate();summary.textContent='';
  priceCheck.style.display=t.infoURL?'':'none';priceView.textContent='';
  for(const [k,f] of Object.entries(inputs))f.value=saved[k]||'';
  inputs.base.value=inputs.base.value||t.wrapped||t.whype||t.eurc||'';inputs.quote.value=t.usdc;
  pairLabel.textContent=(t.eurc?'EURC':'WHYPE')+' / USDC · registered pair · validate on chain before deploying.';
  heading.textContent=n.label+' · chain '+n.chainIdDec+' · '+n.gasSymbol+(n.isMainnet?' · real funds':' · test assets')+' · Enter human amounts. Local tests never use these addresses.';
 }
 button(setup,'Check HyperEVM block mode',async()=>{
  const n=requireNet(),owner=inputs.owner.value.trim();
  if(tokens[n.chainIdDec].infoURL)check(ethers.utils.isAddress(owner),'Enter the Owner / Treasury address in stage 4 first');
  const policy=await blockPolicy(rpc(n),n,owner);
  if(!policy)return 'Selected network has no HyperEVM block preference';
  summary.textContent=json({owner,...policy,documentation:'https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/dual-block-architecture'});
  return policy.advice;
 });
 const priceCheck=button(setup,'Check HYPE prices',async()=>{
   priceView.textContent='';
   const n=requireNet();
   check(tokens[n.chainIdDec]?.whype===inputs.base.value.trim(),'Use the registered HyperEVM WHYPE pair for this check');
   const data=await hyperRead(n,rpc(n),'HYPE');
   check(requireNet()===n&&tokens[n.chainIdDec].whype===inputs.base.value.trim(),'Target changed during market read');
   priceView.textContent='HyperEVM L1Read · HYPE · block '+BigInt(data.block)+' · oracle '+ethers.utils.formatUnits(data.oracle,18)+
     ' USD · mark '+ethers.utils.formatUnits(data.mark,18)+' USD · '+(data.withinBand?'Within 1% at this block. Recheck before trading.':'Outside 1%. Recheck before funding. Current prices fail the swap and hedge checks.');
   return priceView.textContent;
 });
 const priceView=note(setup,'');
 priceView.setAttribute('role','status');
 const requireNet=()=>{check(selected()===active(),'Apply the selected network first');return active();};
 button(setup,'Apply network',async()=>{
  const n=selected();
  if(active()!==n){
   if(n.isMainnet)check(await confirmMainnet(n.label),'Network change cancelled');
   check(selected()===n,"Network changed during review");
   activeNetwork=choice.value;renderNetBar();updateSideNet();
   if(account)await switchWalletNetwork();
  }
  return n.label+' · review wallet chain before signing';
 });
 group(setup,'2 · Base asset and quote asset',{base:'Base ERC-20',quote:'USDC · registered address'});
 inputs.quote.readOnly=true;
 async function validate(){
  const n=requireNet(),v=values();
  check(ethers.utils.isAddress(v.base),'Enter a valid base ERC-20 address for '+n.label);
  const evidence=await probe(rpc(n),n,v.base,v.quote);
  check(n===requireNet()&&v.base===values().base,'Token or network changed');
  verification={...evidence,base:v.base,chain:n.chainIdDec};
  return 'Validated at block '+evidence.block+' · base '+evidence.decimals+' decimals · quote 6 decimals';
 }
 button(setup,'3 · Validate pair',async()=>{const result=await validate();go(limitsPanel);return result;},true);
 button(setup,'Continue with an incomplete draft',()=>go(limitsPanel));
 note(limitsPanel,'Use a different public address for each role. Enter whole tokens or decimals such as 0.25 WHYPE. Conversion uses the validated precision.');
 group(limitsPanel,'4 · Public addresses only',roles);
 group(limitsPanel,'5 · Risk limits in base units, except margin and expiry',risk);
 button(limitsPanel,'Continue to local tests',()=>go(test),true);
 group(manage,'Reserve amounts for step 13',{baseCapital:'Base allocation',usdCapital:'USDC allocation'});
 button(actions,'Save public draft',()=>{
   const v=values();
   for(const [k,x] of Object.entries(v)){
     const safe=roles[k]||k==='base'||k==='quote'?/^(0x[0-9a-f]{0,40})?$/i:k==='expiry'?/^[0-9TZ:-]{0,20}$/:/^\d{0,40}(?:\.\d{0,18})?$/;
     check(safe.test(x),'Only public address fragments, UTC timestamps and token amounts can be saved · '+(roles[k]||risk[k]||k));
   }
   localStorage.setItem(key(),JSON.stringify(v));return 'Saved in this browser for '+selected().label;
 });
 button(actions,'Restore draft',restore);
 button(actions,'Operation recovery',()=>openArea('registry'));
 note(test,'Balança preset · compilation and isolated tests use pinned sources and disposable accounts. Simulation reads the selected RPC. No wallet signature.');
 button(test,'6 · Compile Balança',async()=>{try{const msg=await preset();compiledId=ready().meta.projectId;return msg;}finally{show('wizard');}},true);
 button(test,'7 · Run isolated tests',async()=>{
   let msg;try{if(!ui.pinned())await preset();msg=await lab('demo');}finally{show('wizard');}
   compiledId=ready().meta.projectId;summary.textContent=msg+' · fixture only. Inspect Test Lab for events and gas.';return msg;
 });
 const summary=output(p);
 summary.setAttribute('aria-live','polite');
 function build(future=false){
  const n=requireNet(),v=values(),p=ready();
  check(p.pinned && p.meta.projectId===compiledId,'Compile the pinned Balança build in this wizard');
  check(verification && verification.chain===n.chainIdDec && verification.base===v.base,'Validate this pair before building');
  const addresses=['base','quote',...Object.keys(roles)].map(k=>{
    check(ethers.utils.isAddress(v[k]),'Complete the public address for '+(roles[k]||k));return address(v[k]);
  });
  check(!addresses.includes(ethers.constants.AddressZero)&&new Set(addresses).size===addresses.length,'Use distinct, nonzero token and role addresses');
  const u=k=>{
   try{return units(v[k],k==='margin'||k==='usdCapital'?6:verification.decimals);}
   catch(e){throw Error((risk[k]||k)+' · '+e.message);}
  };
  const args=[v.base,v.quote,v.owner,v.guardian,v.feed,v.verifier,u('goal'),u('bound')];
  const limits=['floor','ceiling','gross','skew','daily'].map(u),caps=['position','residual','margin','hedges'].map(u);
  const [low,high,gross,skew,daily]=limits.map(BigInt);
  check(low<=BigInt(args[6])&&BigInt(args[6])<=high&&high<=gross&&skew>0n&&daily>=BigInt(args[7])&&BigInt(args[7])>0n,'Review inventory and volume limits');
  const expiry=Date.parse(v.expiry)/1000;
  check(/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?Z$/.test(v.expiry)&&Number.isSafeInteger(expiry)&&expiry>0&&(!future||expiry>Date.now()/1000),'Review mandate expiry · future UTC time required for authorization and deployment');
  check(BigInt(u('cap'))<2n**127n,'Order cap exceeds the signed hedge size');
  check(caps[0]!=='0'&&caps[2]!=='0'&&caps[3]!=='0'&&BigInt(u('cap'))>0n&&BigInt(u('cap'))<=BigInt(caps[0]),'Check margin and position caps');
  return {n,p,v,u,expiry,limits,caps,plan:[{alias:'amm',contract:code,args},{alias:'hedge',contract:mandate,args:['$amm',v.dedicated,v.observer]}]};
 }
 button(test,'8–9 · Simulate and estimate',async()=>{
   const s=snapshot();await validate();
   const {p,n,v,plan,limits,caps}=build(true),call=rpc(n);
   const policy=await blockPolicy(call,n,v.owner);
   if(policy)summary.textContent=json(policy);
   const tx={from:v.owner,data:creation(p.all[code],plan[0].args),value:'0x0'};
   const gas=await call('eth_estimateGas',[tx]).catch(e=>{throw Error(e.message+(policy?' · '+policy.advice:''))});
   if(policy&&!policy.enabled&&BigInt(gas)>3000000n)throw Error(policy.advice);
   const runtime=verifyRuntime(p.all[code],await call('eth_call',[tx,'latest']));
   check(s===snapshot()&&n===active()&&ready()===p,'Draft changed');
   summary.textContent=json({network:n.label,policy,publicDraft:v,init:plan,limits,caps,ammGas:String(BigInt(gas)),runtime,
    mandate:'Depends on the confirmed AMM. Gas and simulation run before its separate signature.'});
   reviewed=s;go(review);return 'Simulated · review public addresses and atomic values';
 });
 note(review,'Review the simulation below. The AMM and mandate require separate wallet confirmations. Resume after finality. No funds are deposited during creation.');
 button(review,'10 · Review and sign deployment / resume',async()=>{
  const {p,plan,v}=build(true);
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
 button(review,'11 · Verify both contracts',async()=>{const result=await verify();go(manage);summary.textContent=json(result.map(r=>[r.address,r.runtimeBytecodeHash]));return 'Two finalized creations verified';});
 note(manage,'12 · Apply the limits and mandate while paused, in menu order. Binding permanently connects this AMM to its hedge mandate. Export the bound manifest and open Risk in Balança. Witness and reconciler must confirm the dedicated account, even if flat. 13 · Resume and fund each reserve separately. Every operation requires a wallet confirmation.');
 note(manage,'Position and free margin expire together 5 minutes after the first reading. Renew in Risk before trading. Liquidations and external trades require a new pair of observations. A fill cannot renew this window.');
 const ops=field(manage,'wiz-operation','Operation',['Set guardians','Inventory limits','Hedge limits','Bind hedge mandate','Authorize operator','Resume market','Approve base','Deposit base','Approve USDC','Deposit USDC','Pause market']);
 async function action(mode){
   const draft=snapshot(),op=ops.value,{v,n,limits,caps,u,expiry}=build(op==='Authorize operator');
   const [amm,h]=await verify(),call=checkWallet(),wallet=address(v.owner);
   const checkContext=async()=>{
     check(draft===snapshot()&&op===ops.value&&active()===n,'Review draft again');
     await checkChain(call,n);check(address((await call('eth_accounts'))[0])===wallet,'Owner wallet required');
   };
   await checkContext();
   const usd=op.endsWith('USDC'),token=usd?v.quote:v.base;
   const [target,method,args]=({
    'Set guardians':[amm,'setGuardians',[v.guardian,v.backup]],'Inventory limits':[amm,'setLimits',limits],
    'Hedge limits':[h,'setRisk',caps],'Bind hedge mandate':[amm,'bindMandate',[h.address]],'Authorize operator':[h,'configure',[v.operator,expiry,u('cap')]],'Resume market':[amm,'resume',[]],'Pause market':[amm,'pause',[]]
   })[op]||[];
   const abi=new ethers.utils.Interface(target?.abi||['function approve(address,uint256) returns(bool)','function allowance(address,address) view returns(uint256)']);
   let tx;
   if(target)tx={to:target.address,data:abi.encodeFunctionData(method,args)};
   else{
    const amount=u(usd?'usdCapital':'baseCapital');check(BigInt(amount)>0n,'Amount required');
    if(op.startsWith('Approve')){
     tx={to:token,data:abi.encodeFunctionData('approve',[amm.address,amount])};
    }else tx={to:amm.address,data:new ethers.utils.Interface(amm.abi).encodeFunctionData('deposit',[token,amount])};
   }
   Object.assign(tx,{from:wallet,value:'0x0',chainId:ethers.utils.hexValue(n.chainIdDec)});
   return operation({storage:localStorage,net:n,op,tx,call,context:checkContext,mode,
    lock:(k,f)=>navigator.locks.request(k,f),
    approve:(text,nonce,prior)=>confirm((prior?.final?'Repeat a finalized operation? This creates a NEW transaction.':'Sign this operation?')+' Gas applies. Nonce '+BigInt(nonce)+'\n'+text),
    prepare:async()=>{
    if(op==='Resume market'){
      const iface=new ethers.utils.Interface(amm.abi);
      const result=await call('eth_call',[{to:amm.address,data:iface.encodeFunctionData('hedgeMandate')},'latest']);
      check(address(iface.decodeFunctionResult('hedgeMandate',result)[0])===address(h.address),'Bind the verified mandate before resuming');
    }
    if(op.startsWith('Approve')){
     const allowance=await call('eth_call',[{to:token,data:abi.encodeFunctionData('allowance',[wallet,amm.address])},'latest']);
     check(BigInt(allowance)===0n,'Use or revoke the existing allowance first');
    }
    const gas=BigInt(await call('eth_estimateGas',[tx])).toString();
    const out=await call('eth_call',[tx,'latest']);
    if(op.startsWith('Approve'))check(out==='0x'||BigInt(out)===1n,'Approval failed');
    const text=json({operation:op,network:n.label,gas,owner:wallet,amm:amm.address,token,amounts:v,tx});
    summary.textContent=text;return text;
   }});
 }
 button(manage,'Check position and margin',async()=>{
   const [amm,h]=await verify(),net=requireNet(),call=rpc(net),iface=new ethers.utils.Interface(h.abi);
   const b=await call('eth_getBlockByNumber',['latest',false]);
   const read=async method=>iface.decodeFunctionResult(method,await call('eth_call',[{to:h.address,data:iface.encodeFunctionData(method)},b.number]))[0];
   const [user,market,position,margin,at,age,fresh,aligned,active]=await Promise.all(['account','marketId','position','margin','positionAt','MAX_AGE','marginFresh','nativeAligned','active'].map(read));
   check(net===requireNet()&&(await call('eth_getBlockByNumber',[b.number,false])).hash===b.hash,'Refresh after a network or block change');
   const valid=fresh&&aligned&&Date.now()<=Number(at.add(age))*1000;
   summary.textContent=json({network:net.label,block:b.number,amm:amm.address,mandate:h.address,account:user,market,
     lastPosition:ethers.utils.formatUnits(position,verification.decimals),freeMarginUSD:ethers.utils.formatUnits(margin,6),
     expiresUTC:at.isZero()?null:new Date(Number(at.add(age))*1000).toISOString(),active,validAtRead:valid,
     source:tokens[net.chainIdDec]?.whype?'Dual observations and native HyperEVM check':'Dual attestations · compare with independent exchange evidence in Balança'});
   return valid?'Current at the displayed block. Check the price band before trading.':'No current protection. Reconcile in Balança Risk.';
 });
 const tail=row(manage);
 note(manage,'Check receipt first. Repeat requires a finalized result and a fresh signature. For missing or replaced hashes open Operation recovery in the registry.');
 button(tail,'Simulate operation / check receipt',()=>action('check'));
 button(tail,'Review and sign operation',()=>action('send'));
 button(tail,'Repeat finalized operation',()=>action('repeat'));
 button(tail,'14 · Export verified deployment',async()=>{
  const list=await verify();
  const [amm,h]=list,iface=new ethers.utils.Interface(amm.abi);
  const result=await rpc(requireNet())('eth_call',[{to:amm.address,data:iface.encodeFunctionData('hedgeMandate')},'latest']);
  const bound=address(iface.decodeFunctionResult('hedgeMandate',result)[0])===address(h.address);
  download('deployment-manifest.json',manifest(list));
  return bound?'Verified deployment exported · check roles and reserves in Balança':'Exported for review · bind this mandate before D1 registration';
 });
 choice.onchange=restore;
 p.addEventListener('input',e=>{
  if(e.target===ops)return;
  if(e.target===inputs.base){verification=null;priceView.textContent='';}
  if(e.target===inputs.baseCapital||e.target===inputs.usdCapital)summary.textContent='';
  else invalidate();
 });
 const sync=()=>{if(tokens[active().chainIdDec]&&selected()!==active()){choice.value=activeNetwork;restore();}};
 choice.value=tokens[active().chainIdDec]?activeNetwork:'elysium';
 restore();window.addEventListener('cf-network',sync);
}
