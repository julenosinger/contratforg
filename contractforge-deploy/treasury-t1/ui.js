import {routeModule,verifyObservation} from './assurance.js';
import {planSource} from './planning.js';
import {migrate,seal} from './migration.js';
import {decide} from './dialog.js';
import {invalidate,recordBuild,archivePanel,wizardChecks} from './artifacts.js';
import {catalog} from './catalog.js';
import {routes,initialDomains,destination} from './routes.js';
import {schema} from './evidence.js';
import {controlMethods} from './methods.js';
import {tokenRows,limitAmount,generate,arc,profile,permissions,risk,modules} from './generator.js';
import {openzeppelin} from '../studio/project.js';

const byId=id=>document.getElementById(id);
const section=byId('sec-treasury'), mode=byId('treMode'), root=byId('treAdvanced');
const drafts=new Map(), governanceBuilds=new Map();
let revision=0, current, preset=false;
function add(parent,tag,cls='',text=''){
  const el=document.createElement(tag);
  el.className=cls; el.textContent=text; parent.append(el);
  return el;
}
function button(parent,text,action,primary=false){
  const b=add(parent,'button','btn '+(primary?'btn-primary':'btn-ghost'),text);
  b.type='button'; b.onclick=action; return b;
}
const note=(p,text)=>add(p,'p','bld-note',text);
const actions=p=>add(p,'div','t1-actions');
const grid=p=>add(p,'div','t1-fields');
const defaults={minimum:'0',target:'0',emergency:'0',exposure:'',single:'',daily:'',maxPending:'',maxPayment:'',dailyPayments:''};
const labels=['Minimum liquidity','Target liquidity','Emergency liquidity','Maximum exposure','Maximum transaction','Daily outflow limit','Maximum pending settlement','Maximum single fulfillment','Daily fulfillment cap'];
function custom(){
  return {...defaults,symbol:'',token:'',decimals:'',deposit:true,withdraw:true,fulfill:false,native:false,
    fees:Object.fromEntries(modules.map(m=>[m,0]))};
}
function model(kind,chain,ell){
  const name=ell?'Elligentt':'';
  const base={chain,kind,confirmed:false,capacity:'fixed'};
  if(kind==='governance')return {...base,name:name+'Treasury',signers:'',threshold:2,guardian:'',delay:86400,ttl:604800,hardMax:'',hardDaily:'',rolling:false,newCap:'1000000',tokens:'',fixedRows:'',routes:'',max:'',daily:''};
  return {...base,name:name+'TreasuryVaultV2',owner:'',linked:ell,contractOwner:false,life:86400,cap:500,absoluteFee:'',rolling:false,
    verifiers:'',quorum:2,emitters:'',policyDelay:86400,domains:[...initialDomains],fastDomains:[],routeCap:"",planning:[],cctp:ell,destinations:'',...Object.fromEntries(permissions.map(k=>[k,''])),
    assets:ell?profile(chain).map(a=>({...custom(),...a})):[custom()]};
}
function withoutCeilings(tokens){
  return tokens.split(/\r?\n/).map(row=>{
    const cols=row.trim().split(/\s+/);
    return cols.length===6?cols.slice(0,4).join(' '):row;
  }).join('\n');
}
function save(name,data){
  const url=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));
  const a=document.createElement('a'); a.href=url;a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
let network;
function render(){
  network=activeNetwork;
  if(typeof matDecorate==='function')matDecorate();
  invalidate();
  const kind=mode.value,net=NETWORKS[activeNetwork],chain=net.chainIdDec;
  revision++;
  section.classList.toggle('t1-active',kind!=='basic');
  root.hidden=kind==='basic';root.replaceChildren();
  if(root.hidden)return;
  if(!arc[chain])preset=false;
  if(location.pathname==='/treasury'){
    const url=new URL(location.href);
    url.searchParams.set('mode',kind);
    url.searchParams.set('chain',chain);
    if(preset)url.searchParams.set('preset','elligentt');else url.searchParams.delete('preset');
    history.replaceState(history.state,'',url);
  }
  const key=[kind,chain,preset].join('-');
  const storage='cf.treasury.t3.'+key;
  if(!drafts.has(key)){
    const form=model(kind,chain,preset);
    try{
      const saved=JSON.parse(localStorage.getItem(storage));
      if(saved?.chain===chain && saved.kind===kind && (kind==='governance' ||
        (Array.isArray(saved.assets)&&saved.assets.length<=8&&Array.isArray(saved.domains)&&saved.assets.every(a=>a?.fees)))){
        for(const k of Object.keys(form))if(Object.hasOwn(saved,k)&&
          (typeof form[k]===typeof saved[k]||typeof saved[k]==='string'&&typeof form[k]==='number'))form[k]=saved[k];
      }
    }catch{}
    drafts.set(key,form);
  }
  const c=current=drafts.get(key);
  c.confirmed=false;
  const gov=kind==='governance';
  const wide=c.capacity==='unlimited';
  const modeTitle=wide?'Unlimited Structural Capacity':'Fixed Structural Capacity';
  const labKey=[chain,preset,c.capacity,byId('solcVersion').value].join('-');
  const bar=actions(root);
  if(arc[chain])button(bar,preset?'Exit Elligentt preset':'Elligentt Protocol Treasury',()=>{
    preset=!preset; if(preset)mode.value='governance'; render();
  });
  if(preset)button(bar,gov?'B · Configure Vault':'A · Configure Governance',()=>{mode.value=gov?'vault':'governance';render();});
  button(bar,'Change network',()=>toggleNetPanel(true));
  note(root,'Experimental · Not audited · '+net.label+' · '+chain+' · One chain per build. No wallet required.');
  if(chain===46623)note(root,'Network identity conflict. This legacy draft uses 46623. Robinhood now documents 4663. Local review only. Never sign for this profile.');
  if([998,999].includes(chain))note(root,'HyperEVM · Check big-block eligibility and simulate creation gas. The observed small-block budget is insufficient for these builds.');
  if(net.chainIdAmbiguous)note(root,'Shared chain ID · verify the RPC genesis and network identity before relying on signatures.');
  if(!net.solidityDeploy){ note(root,'Select a Solidity network to generate this contract.');return; }
  if(preset)note(root,'Elligentt Protocol Treasury · Configure and export A and B separately. The vault takes the verified governance address at construction.');
  const layout=add(root,'div','bld-grid'), main=add(add(layout,'div','bld-main'),'div','form-panel bld-panel');
  const aside=add(add(layout,'aside','bld-side'),'section','bld-card');
  add(aside,'h3','','Mainnet readiness');
  note(aside,'Experimental · Deployment Ready: No. Locally Tested, Fork Tested, Security Reviewed and Independently Audited: no evidence for this exact build.');
  note(aside,gov?'Review each direct target, its code and permitted selectors. No proxies or generic executors.':'Admin signatures depend on independent source verification. Circle mint and the relayer integration require separate validation.');
  const build=add(aside,'pre','t1-review');
  add(aside,'h3','','Configuration Summary');
  const summary=add(aside,'pre','t1-review');
  let configuration;
  const message=add(aside,'pre','t1-review');
  const output=add(root,'div','codepanel');output.id='t1-output';output.hidden=true;
  {
    const file=add(bar,'input');file.type='file';file.accept='.sol,.md,.json';file.hidden=true;
    if(preset&&chain===5042)button(bar,'Import T4 reference source',()=>file.click());
    button(bar,'Import source',()=>file.click());
    button(bar,'Import review',()=>file.click());
    file.onchange=async()=>{
      const selected=file.files[0];file.value='';
      if(!selected)return;
      const checkpoint=revision;
      try{
        if(selected.size>1000000)throw Error('Select a Treasury review or reference export up to 1 MB.');
        const text=await selected.text();
        const result=await migrate(text,kind,chain,await openzeppelin());
        if(checkpoint!==revision||current!==c)return;
        const {draft,version,original,hash}=result;
        const next={...model(kind,chain,preset),...draft,confirmed:false};
        const diff=Object.keys(next).filter(k=>k!=='confirmed'&&JSON.stringify(c[k])!==JSON.stringify(next[k]))
          .map(k=>k+'\nBefore · '+JSON.stringify(c[k])+'\nAfter · '+JSON.stringify(next[k])).join('\n\n');
        const title='Import '+next.name;
        const info=kind+' · T'+version+' · '+net.label+' ('+chain+') · '+next.capacity+
          '\nFile validated locally. Identity and financial readiness remain unverified.'+
          '\nThis replaces the local draft and saves addresses in this browser. Review permissions, fees and limits again.';
        const detail='File (UTF-8) · '+ethers.utils.id(text)+'\nOriginal source · '+original+'\nT4.9 source · '+hash+'\n\n'+(diff||'No configuration differences.');
        if(!await decide(title,info,'Confirm Import',detail)||checkpoint!==revision||current!==c)return;
        if(gov)governanceBuilds.clear();
        Object.assign(c,next);
        update();render();
        const feedback=root.querySelector('[role=status]');
        feedback.textContent='Imported T'+version+' · '+next.name+'. Review and confirm the addresses before generating.';
        feedback.tabIndex=-1;feedback.focus();
      }catch(e){
        if(checkpoint!==revision||current!==c)return;
        message.textContent='Import failed. '+e.message+' Select the matching network and builder. Draft unchanged.';
        message.setAttribute('role','alert');message.tabIndex=-1;message.focus();
      }
    };
  }
  const comparison=note(aside,'');
  comparison.setAttribute('aria-live','polite');
  let confirmBox,exportRow,status,signatureStatus;
  function update(edit=true){
    if(signatureStatus)signatureStatus.textContent="";
    if(edit && gov)governanceBuilds.delete(labKey);
    invalidate();
    build.textContent="Not compiled";
    revision++;
    c.confirmed=false;
    if(confirmBox)confirmBox.checked=false;
    try{localStorage.setItem(storage,JSON.stringify(c));}catch{}
    configuration={...c,absoluteFee:gov?undefined:(c.absoluteFee||c.cap),constructorArgs:c.linked?['address initialGovernance · pending verification']:[],
      routesV2:c.cctp?routes(chain).filter(r=>c.domains.includes(r.domain)):undefined,
      domains:c.cctp?c.domains:undefined,confirmed:undefined};
    delete configuration.fixedRows;
    if(gov&&wide){
      delete configuration.hardMax;delete configuration.hardDaily;delete configuration.newCap;
    }
    if(!gov && wide)configuration.contractOwner=true;
    if(!gov)configuration.assets=c.assets.map(a=>{
      const entry={...a};
      if(wide){delete entry.structural;entry.withdrawal=a.withdrawal||a.single;}
      else delete entry.withdrawal;
      return entry;
    });
    summary.textContent=modeTitle+' · '+net.label+' · '+chain+'\n'+JSON.stringify(configuration,null,2);
    message.textContent='Draft · Review before generating';
    if(gov){
      try{
        const native=arc[chain]?'USDC':net.gasSymbol;
        const details=['Native '+native+' · 18 decimals'];
        for(const [v,label] of [[c.max,'Transaction'],[c.daily,'Daily'],[c.hardMax||c.max,'Transaction ceiling'],[c.hardDaily||c.daily,'Daily ceiling']].slice(0,wide?2:4))
          details.push(label+' · '+v+' '+native+' → '+limitAmount(v,18,'Native '+label,wide));
        for(const [a,n,d,p,m,h] of tokenRows(c)){
          const symbol=profile(chain).find(t=>t.token===a)?.symbol||a;
          const human=x=>p===255?'Legacy base units':ethers.utils.formatUnits(x.toString(),p)+' '+symbol;
          details.push(symbol+' · '+(p===255?'check decimals on-chain':p+' decimals'),'Transaction · '+human(n)+' → '+n,'Daily · '+human(d)+' → '+d);
          if(!wide)details.push('Ceilings · '+m+' / '+h+' base units');
        }
        message.textContent=details.join(' · ');
      }catch(e){message.textContent=e.message;}
    }
    const sibling=[gov?'vault':'governance',chain,preset].join('-');
    let other=drafts.get(sibling);
    try{other??=JSON.parse(localStorage.getItem('cf.treasury.t3.'+sibling));}catch{}
    const a=gov?c:other,b=gov?other:c;
    const notes=[];
    if(a&&b){
      if((a.capacity||'fixed')!==(b.capacity||'fixed'))notes.push('Capacity mismatch · linked Treasury and Vault must use the same mode.');
      const wallets=s=>String(s||'').toLowerCase().match(/0x[a-f0-9]{40}/g)||[];
      for(const key of ['signers','guardian']){
        for(const role of [...permissions,'verifiers']){
          if(wallets(a[key]).some(w=>wallets(b[role]).includes(w)))notes.push('Shared wallet · Treasury '+key+' / Vault '+role);
        }
      }
      if(!!a.rolling!==!!b.rolling)notes.push('Different windows · compare both spending periods before funding.');
    }else notes.push('Configure both drafts to compare roles and spending windows.');
    comparison.textContent=notes.join(' · ')+' Review key independence separately.';
    if(!gov){
      const ceiling=c.absoluteFee===''?c.cap:c.absoluteFee;
      const fmt=x=>/^\d{1,4}$/.test(x)?x+' bps ('+(+x/100)+'%)':'check input';
      const details=['Fees · initial '+fmt(c.cap)+' · absolute '+fmt(ceiling)];
      for(const asset of c.assets){
        if(!asset.symbol)continue;
        const keys=['single','daily',wide?'withdrawal':'structural','exposure','maxPayment','dailyPayments'];
        for(const k of keys){
          const x=k==='structural'?(asset.structural||asset.single):k==='withdrawal'?(asset.withdrawal||asset.single):asset[k];
          if(x && /^\d{1,2}$/.test(asset.decimals)&&+asset.decimals<=36){
            try{details.push(asset.symbol+' '+(wide&&k==='single'?'deposit':k)+' · '+x+' → '+limitAmount(x,+asset.decimals,k,wide));}catch(e){details.push(e.message);}
          }
        }
      }
      message.textContent=details.join(' · ');
    }
    if(status)status.textContent='';
    if(exportRow)exportRow.replaceChildren();
    output.hidden=true;
  }
  function group(n,title,open=false){
    const el=add(main,'details','bld-block');el.open=open;
    add(el,'summary','bld-h',n+'  ·  '+title);return el;
  }
  function field(p,obj,k,title,type='text',id=k,refresh=false){
    const wrap=add(p,'div','field'),label=add(wrap,'label',type==='checkbox'?'t1-check':'',title);
    const input=add(wrap,type==='area'?'textarea':'input');
    if(type!=='area')input.type=type;
    label.htmlFor=input.id='t1-'+id;
    input.autocomplete='off'; input.spellcheck=false;
    if(type==='checkbox'){label.prepend(input);input.checked=!!obj[k];}
    else input.value=obj[k]??'';
    input.oninput=()=>{
      obj[k]=type==='checkbox'?input.checked:input.value;
      if(k==='confirmed'){if(!input.checked)update();return;}
      if(refresh)render();else update();
    };
    return input;
  }
  const identity=group(1,'Treasury Identity',true);
  field(identity,c,'name','Contract name');
  const capacityField=add(identity,'div','field');
  add(capacityField,'label','','Financial Capacity Mode').htmlFor='t1-capacity';
  const capacity=add(capacityField,'select');capacity.id='t1-capacity';
  for(const [value,title] of [['fixed','Fixed Structural Capacity'],['unlimited','Unlimited Structural Capacity']])
    add(capacity,'option','',title).value=value;
  capacity.value=c.capacity;
  capacity.onchange=async()=>{
    const checkpoint=revision;
    if(gov){
      if(capacity.value==='unlimited'){
        c.fixedRows=c.tokens;
        c.tokens=withoutCeilings(c.tokens);
      }else if(c.fixedRows){
        if(c.tokens!==withoutCeilings(c.fixedRows)&&(!await decide('Restore Fixed token rows?','Export the Unlimited review first to keep the edited rows.','Restore rows')||checkpoint!==revision)){
          capacity.value=c.capacity;return;
        }
        c.tokens=c.fixedRows;c.fixedRows='';
      }
    }
    if(gov)governanceBuilds.delete(labKey);
    c.capacity=capacity.value;
    c.confirmed=false;
    render();
  };
  if(wide)note(identity,'A compromised quorum can raise budgets up to technical limits. Separate signing keys from operational roles. No permanent commercial amount ceiling. Every payment still needs positive amounts, a governed budget and available capital. Zero reserve means no floor. Zero exposure blocks exposure. Use permissions to disable operations. Fee ceilings remain fixed. Amounts and cumulative totals must fit uint256. Network, token and Circle limits still apply.');
  note(identity,'Import T4–T4.9 reviews, T4.9 Solidity or a recognized legacy reference source. Use the same chain and contract type. Exports include public addresses. Keep backups private.');
  note(identity,'Deployment mode · '+(gov?'Governed signer changes · fixed chain':c.linked?'Governance address at construction':'Fixed owner and chain'));
  if(arc[chain]&&!gov)note(identity,'Use the verified asset buttons below. Limits are entered in whole tokens or fractions. The Vault never adds native USDC to the ERC-20 balance.');
  const roles=group(2,'Governance & Signers',true);
  if(gov){
    field(roles,c,'signers','Signers · one public address per line','area');
    field(roles,c,'threshold','Approval threshold');
    note(roles,'At least two approvals. Proposing never counts as an approval. A signer or threshold change invalidates all pending proposals.');
    const assets=group(3,'Assets & Networks');
    note(assets,'Native payments use '+net.gasSymbol+' (18 decimals). ERC-20 payments require a listed token.');
    const limits=grid(assets);
    field(limits,c,'max','Native transaction cap');field(limits,c,'daily','Native daily cap');
    if(wide)note(assets,'Enter human amounts. Multisig Configure changes both budgets after the timelock. Future tokens have their own operating limits.');
    else note(assets,'Enter human amounts with a decimal point. Example on Arc · 1000 USDC → 1000000000000000000000 native units. Blank ceilings freeze the upper bound at the initial cap.');
    if(!wide)note(limits,'Blank ceilings lock in the starting limits. Compare these absolute limits with future Vault funding needs.');
    if(arc[chain])note(limits,'Arc USDC funding must be an exact multiple of 10¹² native base units.');
    if(!wide)field(limits,c,'hardMax','Native transaction ceiling');
    if(!wide)field(limits,c,'hardDaily','Native daily ceiling');
    if(!wide)field(assets,c,'newCap','Future assets · absolute daily ceiling in whole tokens');
    field(assets,c,'rolling','Rolling 24 hours (includes the full oldest overlapping hour). Otherwise resets at UTC midnight.','checkbox');
    field(assets,c,'tokens',wide?'Accepted tokens · address decimals transaction daily · one row per token':'Accepted tokens · address decimals transaction daily [transactionCeiling dailyCeiling] · one row per token','area');
    note(assets,'Use human token amounts. Legacy three-column rows (address transaction daily) remain in base units. Check the converted values before generating.');
    const calls=group(4,'Operator Permissions & Ownership');
    field(calls,c,'routes','Approved calls · target and 0x selector, space separated, one pair per line','area');
    note(calls,'Authorize a deposit source by multisig proposal (action 17). Each batch pulls fresh capital from that sender. Direct balances still require separate reconciliation.');
    note(calls,'Only approved direct control targets of this mode and listed Vault selectors can execute. Leave blank to approve each route by proposal after deployment.');
    const control=group(9,'Risk & Emergency Controls');
    field(control,c,'guardian','Emergency guardian');
    field(control,c,'delay','Timelock after quorum · seconds');
    field(control,c,'ttl','Proposal lifetime · seconds');
  }else{
    field(roles,c,'linked','Supply governance contract at deployment','checkbox','linked',true);
    if(!c.linked){
      field(roles,c,'owner','Owner / governance');
      if(wide)note(roles,'Only a verified Unlimited Governance Treasury contract can own this Vault. Review runtime, quorum and signers separately.');
      else field(roles,c,'contractOwner','Require owner contract code','checkbox');
    }else note(roles,'Constructor requires initialGovernance with matching capacity mode and verified deployed code. Confirm that public address in the constructor panel.');
    const assets=group(3,'Assets & Networks',true);
    if(arc[chain])note(assets,'Arc USDC shares its native balance. Only the 6-decimal ERC-20 interface is used. Gas is separate.');
    const access=group(4,'Operator Permissions');
    note(access,'Separate addresses for each role. Enter one public address per line.');
    for(const k of permissions)if(k!=='Guardian')field(access,c,k,k==='Settlement'?'Settlement operator':k==='Rebalancer'?'Rebalancer · optional':k,'area');
    field(access,c,'destinations','Approved rebalancing destinations · required for rebalancers','area');
    const liquidity=group(5,'Liquidity Management');
    field(liquidity,c,'rolling','Rolling 24 hours including the oldest overlapping hour. Unchecked uses UTC calendar days.','checkbox');
    note(liquidity,'Choose once per contract. UTC allows adjacent budgets at midnight. Rolling is conservative. Funding spends the Treasury budget. Vault outflows count actual debits and fulfillment separately counts gross payments.');
    note(liquidity,'The per-asset exposure cap covers all routes combined. A route limit can only narrow it. Custody enables deposits and withdrawals. Fulfillment also needs liquidity, an authorized order and verifier quorum.');
    note(liquidity,'Use token amounts, not base units. A zero reserve leaves no operating buffer. Commitments and escrow stay protected. Emergency ≤ minimum ≤ target. Set all fulfillment limits to 0 for custody-only assets.');
    const intents=group(6,'Intent & Fulfillment');
    note(intents,'Unregistered transfers · recoverOrder requires a fresh admin and verifier quorum over the confirmed source and beneficiary, with zero operator and fee. Claims require actual receipts. Never retry an uncertain payment as a recovery.');
    field(intents,c,'life','Maximum authorization lifetime · seconds');
    field(intents,c,'verifiers','Independent financial verifiers · 2 to 8 public addresses, one per line','area');
    field(intents,c,'quorum','Required verifier signatures · minimum 2');
    note(intents,'Initial emitters apply chain-wide. Leave blank for governed enrollment. The first scoped policy permanently disables the legacy chain-wide rule for that chain. New orders require the current commitment and independent quorum. Arc USDC must use Circle when CCTP is enabled.');
    field(intents,c,'emitters','Non-CCTP source events · chain ID and emitter address per line','area');
    const policy=add(intents,'details');
    add(policy,'summary','','Prepare a governed Non-CCTP source');
    note(policy,'Offline proposal only. Use a linked multisig. Enter a configured asset symbol, human exposure (0 stops new orders), two source addresses and bytes32 IDs. Check that no Circle lane exists. Activation needs governance, a timelock and independent verification of every payment.');
    const row=add(policy,'textarea');row.id='t1-policy';
    row.setAttribute('aria-label','Non-CCTP source parameters');
    row.placeholder='chain asset application service emitter token exposure reviewHash previousVersion';
    note(policy,row.placeholder);
    const result=add(policy,'pre','t1-review');
    button(policy,'Export source proposal',()=>{
      try{
        const plan=planSource(c,row.value);
        result.textContent=JSON.stringify(plan,null,2);
        save('source-proposal.json',result.textContent);
      }catch(error){result.textContent=error.message;}
    });
    row.oninput=()=>{result.textContent='';};
    note(intents,'Verifiers must independently check the finalized receipt, event and Circle nonce. Admin signs the EIP-712 Order with the current permission epoch. Verify source funds independently. An operator locks gross liquidity before sending the exact net payment.');
    const settle=group(7,'Settlement & CCTP');
    if(arc[chain]&&c.assets.some(a=>a.symbol==='USDC')){
      field(settle,c,'cctp','Require CCTP V2 for USDC → Arc','checkbox','cctp',true);
      if(c.cctp){
        note(settle,'Requires matching governance and its registry. Fulfillment can be enabled later under a separate risk policy. Selected USDC lanes are seeded at construction. Exposure starts paused. Review every lane before activation.');
        field(settle,c,'routeCap','USDC per source · blank uses USDC exposure');
        catalog(settle,c,{note,add,button,actions,save,update});
        note(settle,'Use the Vault as USDC destination caller and mint recipient. Hook = 32-byte intent ID. Bind the nonce before mint. Standard 2000 by default. Fast 1000 adds finality risk.');
      }
    }else c.cctp=false;
    note(settle,'Other routes require a funded reimbursement. Settlement cannot be finalized by memo.');
    const fees=group(8,'Fee Configuration');
    field(fees,c,'cap','Initial operational fee limit · bps (0–2000)');
    field(fees,c,'absoluteFee','Absolute structural fee ceiling · bps (0–2000)');
    note(fees,'Blank locks the ceiling at the initial limit. 500 bps = 5%. A delayed policy may change the operating limit within that ceiling. Rates above a reduced limit stop new charges. Existing orders keep their price.');
    note(fees,'Rates round down to base units. Non-Turbo fees require an Admin bill and payment from its named payer.');
    const emergency=group(9,'Risk & Emergency Controls');
    field(emergency,c,'policyDelay','Risk policy delay · seconds (3600–2592000)');
    field(emergency,c,'Guardian','Emergency guardian','area');
    note(emergency,'Starts with six exposure domains paused. Settlement, reimbursement and recovery have separate controls. Rebalancing requires a keeper and can only move excess above target to approved destinations.');
    c.assets.forEach((a,i)=>{
      const title='Asset '+(i+1)+(a.symbol?' · '+a.symbol:'');
      for(const p of [assets,liquidity,fees])add(p,'h4','',title);
      const item=(p,key,label,t='text',refresh=false)=>field(p,a,key,label,t,i+'-'+key,refresh);
      const tokenGrid=grid(assets);
      const sym=item(tokenGrid,'symbol','Token symbol');
      sym.onchange=()=>{ if(arc[chain] && a.symbol==='USDC')render(); };
      if(!arc[chain])item(tokenGrid,'native','Native asset','checkbox',true);
      if(!a.native)item(assets,'token','Token contract address');
      else {a.token='';a.decimals=18;}
      if(!a.native)item(assets,'decimals','Decimals');
      const flags=grid(assets);
      for(const key of ['deposit','withdraw','fulfill'])item(flags,key,{deposit:'Deposit',withdraw:'Withdrawal',fulfill:'Fulfillment'}[key],'checkbox',key==='fulfill');
      button(actions(assets),'Remove '+title,()=>{c.assets.splice(i,1);render();});
      const limits=grid(liquidity);
      risk.forEach((k,j)=>item(limits,k,wide&&k==='single'?'Deposit limit':labels[j]));
      if(wide)item(limits,'withdrawal','Withdrawal limit · blank uses deposit limit');
      else item(limits,'structural','Transaction ceiling · blank uses maximum transaction');
      const rates=grid(fees);
      for(const k of Object.keys(a.fees))field(rates,a.fees,k,k+' · bps','text',i+'-fee-'+k.replaceAll(' ','-'));
      const extra=add(fees,'input');extra.placeholder='Custom module name';extra.setAttribute('aria-label',title+' custom module name');
      button(actions(fees),'Add fee module',()=>{
        const k=extra.value.trim();
        if(!/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k)||Object.hasOwn(a.fees,k))return note(fees,'Enter a unique module name.');
        a.fees[k]=0;render();
      });
    });
    if(c.assets.length<8){
      const row=actions(assets);
      const weth=destination(chain)?.extra.WETH;
      if(weth&&!c.assets.some(a=>a.symbol==='WETH'))
        button(row,'Add WETH',()=>{c.assets.push({...custom(),symbol:'WETH',token:weth.token,decimals:weth.decimals});render();});
      button(row,'Add asset',()=>{c.assets.push(custom());render();});
      for(const token of profile(chain))if(!c.assets.some(a=>a.symbol===token.symbol))
        button(row,'Add '+token.symbol,()=>{c.assets.push({...custom(),...token});render();});
    }
  }
  const review=group(10,'Review & Generate',true);
  if(!gov)note(review,'Direct receipts remain quarantined until independently attributed. A receipt can fund capital or recovery only once.');
  note(review,'T4.9 · Experimental. Compile A first for linked deployment. Review dependency implementations and administrators independently. A runtime hash alone cannot identify a proxy upgrade.');
  if(!gov){
    const panel=add(review,'details');add(panel,'summary','','Route pricing and recovery');
    note(panel,'Use the signed origin chain ID, domain, route version and emitter. For funded orders use version 0. Apply the resulting module with setAppFee for this asset and application through delayed governance. An explicit zero waives the fee.');
    const vault=add(panel,'input');vault.placeholder='Expected deployed Vault address';vault.setAttribute('aria-label',vault.placeholder);
    const proof=add(panel,'textarea');proof.placeholder='Signed dependency report JSON';proof.setAttribute('aria-label',proof.placeholder);
    const check=signatureStatus=add(panel,'pre','t1-review');
    button(actions(panel),'Check report signatures',()=>{
      try{
        if(proof.value.length>32000)throw Error('Invalid report size');
        const digest=verifyObservation(JSON.parse(proof.value),{chain,vault:vault.value.trim(),verifiers:c.verifiers.trim().split(/\s+/),quorum:Number(c.quorum),now:Math.floor(Date.now()/1000)});
        check.textContent='Draft quorum signatures match · '+digest+' · Finality, on-chain review and live dependencies still require verification.';
      }catch{check.textContent='Unverified. Check the chain, Vault, expiry and verifier quorum.';}
    });
    for(const item of [proof,vault])item.oninput=()=>{check.textContent='';};
    const row=add(panel,'input');row.placeholder='Source chain, domain, version, emitter';row.setAttribute('aria-label',row.placeholder);
    const response=add(panel,'pre','t1-review');
    button(actions(panel),'Calculate route module',()=>{
      try{
        const parts=row.value.trim().split(/[ ,]+/);
        if(parts.length!==4 || !parts.slice(0,3).every(s=>/^(0|[1-9][0-9]*)$/.test(s)))throw Error();
        response.textContent=routeModule(...parts);
      }catch{response.textContent='Enter three unsigned integers and a valid source address.';}
    });
    note(panel,'A superseded funded source requires a delayed review of the exact recovery digest and fresh signatures. Confirm actual funding and escrow before relaying a claim.');
  }
  confirmBox=field(review,c,'confirmed','I reviewed the network, public addresses, roles and limits.','checkbox');
  status=note(review,'');status.setAttribute('role','status');
  const row=actions(review);exportRow=actions(review);
  button(row,'Generate contract',async()=>{
    invalidate();
    const serial=++revision;
    exportRow.replaceChildren();output.hidden=true;
    build.textContent='Not compiled';
    try{
      status.textContent='Checking OpenZeppelin 5.4.0…';
      const oz=await openzeppelin();
      if(serial!==revision)return;
      const src=generate({...configuration,confirmed:c.confirmed},oz);
      if(!gov && (c.linked||src.initialOwner))src.labGovernance=governanceBuilds.get(labKey);
      pendingSource=src;pendingCtorArgs=[];
      renderCtorArgs();byId('pendingContractLabel').value=src.name+'.sol ('+net.label+')';
      output.hidden=false;showCode(output.id,src.name+'.sol',src.code);
      message.textContent=status.textContent='Generated · Experimental · Not audited';
      exportRow.replaceChildren();
      note(exportRow,'Workspace: choose Import current builder. Save any existing edits first.');
      const valid=()=>serial===revision && pendingSource===src;
      if(!src.code.startsWith('// SPDX-License-Identifier: MIT\n// ContractForge '+'T4.9') ||
        !src.code.includes('pragma solidity ^0.8.24;') || !src.code.includes('contract '+src.name+' is ReentrancyGuard') ||
        !src.code.trimEnd().endsWith('}'))throw Error('Incomplete Treasury source. Regenerate before export.');
      const digest=ethers.utils.id(src.code);
      note(exportRow,'Complete .sol · Keccak-256 '+digest);
      button(exportRow,'Copy complete source',async()=>{
        if(!valid()||ethers.utils.id(src.code)!==digest)return;
        try{await navigator.clipboard.writeText(src.code);if(valid())status.textContent='Copied complete '+src.name+'.sol';}
        catch{if(valid())status.textContent='Clipboard unavailable. Use Export source.';}
      });
      button(exportRow,'Export source',()=>valid()&&save(src.name+'.sol',src.code));
      button(exportRow,'Compile locally',async e=>{
        if(!valid())return;
        const b=e.currentTarget;b.disabled=true;
        try{
          status.textContent='Compiling…';
          const result=await compileSource(src.name,src.code,src.name);
          if(!valid())return;
          const manifest=recordBuild(src,result,build);
          if(gov)governanceBuilds.set(labKey,src);
          button(exportRow,'Export review',()=>{
            if(!valid()||window.cfTreasury.reason(src))return;
            const args=ctorSummary();
            const report={schemaVersion:'4.9',...manifest,configuration,
              qualification:{financial:false,reviewed:false,monitored:false},
              deploymentPlan:{version:5,creation:'atomic children',chain,capacity:configuration.capacity,
                children:gov?(result.registryAbi?['TreasuryRouteRegistry']:[]):['TreasuryEvidence'],
                dependencies:{tokens:src.labTokens,endpoints:src.labEndpoints,parent:src.labGovernance?.verifiedBuild?.hash},
                sequence:gov?['simulate','verify governance and directory','check owner before pairing']:
                  ['simulate','verify owner, Evidence and pause mask','bind by quorum','reconcile before selective activation'],
                initWithArguments:manifest.initBytes+32*new ethers.utils.Interface(result.abi).deploy.inputs.length,
                integrity:{unidentified:'quarantined',credit:gov?'multisig reference':'attestCredit + delayed reconcile',
                  historicalReceipt:!gov&&!!c.cctp,scope:'destination chain / transaction / event index'},
                releaseChecks:['Verify exact runtime and chain','Reconcile unresolved receipts and claims',
                  'Check implementation, manager and issuer policies','Obtain independent review and authorization'],
                initialExposure:gov?'review signer limits':'paused',requiresIndependentReview:true},
              constructorFields:args,constructorStatus:args.length?'Pending on-chain governance verification':'No parameters'};
            if(!gov)report.authorization={schema,domain:{name:'ContractForge Treasury',version:'4',chainId:chain,verifyingContract:'Requires deployed Vault address'}};
            if(c.cctp)report.destination={domain:26,transmitter:arc[chain][2],messenger:arc[chain][3],standardFinality:2000};
            report.seal=seal(report);
            save(src.name+'.review.json',JSON.stringify(report,null,2));
          });
          status.textContent='Compiled · '+result.compilerVersion+' · '+result.abi.length+' ABI entries';
          if(gov&&result.registryAbi)button(exportRow,'Export Registry ABI',()=>valid()&&save(src.name+'.registry.abi.json',JSON.stringify(result.registryAbi,null,2)));
          if(!gov&&result.evidenceAbi)button(exportRow,'Export Evidence ABI',()=>valid()&&save(src.name+'.evidence.abi.json',JSON.stringify(result.evidenceAbi,null,2)));
          button(exportRow,'Export ABI',()=>valid()&&save(src.name+'.abi.json',JSON.stringify(result.abi,null,2)));
          button(exportRow,'Export bytecode',()=>valid()&&save(src.name+'.bin',result.bytecode));
        }catch(err){if(serial===revision){status.textContent=err.diagnostics?.[0]?.formattedMessage||err.message;b.disabled=false;}}
      },true);
      for(const [text,dest] of [['Compile & Deploy','deploy'],['Solidity Workspace','solidity'],['Test Lab','lab'],['ABI Playground','playground'],['Gas Estimator','gas'],['Verify','verify'],['Contract Registry','registry']]){
        button(exportRow,text,()=>{
          if(pendingSource!==src){status.textContent='Builder buffer changed. Generate again.';return;}
          navigateTo(dest);
        });
      }
    }catch(err){if(serial===revision)status.textContent=err.message;}
  },true);
  button(row,'Deployment sequence',()=>{navigateTo('installation');showGuide();});
  update(false);
}
function showGuide(){
  const host=byId('mount-installation');
  if(!host)return;
  byId('t1-guide')?.remove();
  const card=document.createElement('section');card.className='form-panel';card.id='t1-guide';host.prepend(card);
  add(card,'h3','','Treasury deployment sequence · Read only');
  for(const line of wizardChecks())note(card,line);
  for(const s of [
    '1. Match both capacity modes. Verify chain, signer quorum, guardian, units, fee ceiling, budgets and period.',
    '2. Generate A and B separately. B deploys its own TreasuryEvidence.',
    '3. Compile both locally with the same pinned Solidity version.',
    '4. Export complete sources, Registry and both Vault ABIs, bytecode and review manifests.',
    '5. Compare runtime and source hashes, dependency implementations, token precision, constructor arguments, roles, routes, verifiers and budgets.',
    '6. Rehearse both constructors in Test Lab and on an isolated fork.',
    '7. After separate approval, deploy A once. Recover any pending creation by hash first.',
    '8. Verify finality, A runtime and roles before binding initialGovernance in B.',
    '9. Verify A directory, B owner, evidence(), registry() and paused domains. Approve exact selectors on each target and a separate funding route.',
    '10. On Arc with Circle, approve bindVault(B) on the original directory through A and verify governor(), authorityVault() and matching Evidence. Outside Arc, approve PairVault (action 18) through A before funding. Test quorum, recognized capital, payment, reimbursement, late recovery and withdrawal.',
    'V5 · Children are created atomically. If interrupted, check the original receipt and child pointers before proceeding. Never initialize a replacement from an unverified address.',
    'Unidentified transfers remain quarantined. For a direct Vault deposit, independently verify the event, review its proof, obtain admin and verifier signatures, then use attestCredit before delayed reconciliation.',
    'Historical mint recovery requires an independent finalized receipt, a delayed review and financial signatures. An unexplained deposit remains unclassified.',
    'Check constructor gas and exact runtime on the connected provider before Publish. Verify initial pause masks, exposure, registered assets and authorized roles before funding.',
    'Circle routes require a Vault-only destination caller. Verify the service and Token Manager, reconcile the billing journal and review governance proposals before opening any lane.',
    '11. Verify guardian and signer separation. Simulate funding, selective pauses, escrow claims, source changes, emergency isolation and recovery. Require separate financial qualification.',
    '12. Reconcile legacy obligations. Vote on each domain before lifting the broad pause. The Balança controls below are unrelated.'
  ])note(card,s);
  const selectors=add(card,'details');add(selectors,'summary','','Vault selector reference');
  for(const fn of Object.keys(controlMethods(current?.capacity==='unlimited')))
    note(selectors,ethers.utils.id(fn).slice(0,10)+' · '+fn);
  button(actions(card),'Back to Treasury',()=>navigateTo('treasury'));
}
const accepted=byId('tre_tokens');
const hint=accepted.parentElement.querySelector('.hint');
const label=add(accepted.parentElement,'label','','Enforce accepted tokens · single network');
const enforce=document.createElement('input');enforce.id='treEnforce';enforce.type='checkbox';label.prepend(enforce);
enforce.onchange=()=>{hint.textContent=enforce.checked?'Comma-separated token addresses or known USDC / EURC symbols. Native currency is always allowed.':'Not used by the generator unless enforcement is enabled.';};
mode.onchange=()=>{if(mode.value==='basic')preset=false; render();};
archivePanel(section.querySelector('.t1-choice'));
section.addEventListener('input',e=>{if(mode.value==='basic'&&e.target!==mode)invalidate();});
byId('solcVersion').addEventListener('change',()=>{if(mode.value!=='basic')render();});
window.addEventListener('cf-network',()=>{if(network!==activeNetwork)render();});
window.addEventListener('cf-section',e=>{if(e.detail==='installation'&&mode.value!=='basic')showGuide();});
const query=new URLSearchParams(location.search);
if(location.pathname==='/treasury'&&['vault','governance'].includes(query.get('mode'))){
  mode.value=query.get('mode');
  preset=/^el+igentt$/i.test(query.get('preset')||'');
  const requested=query.get('chain')||(preset?'5042':'');
  const key=Object.getOwnPropertyNames(NETWORKS).find(k=>String(NETWORKS[k].chainIdDec)===requested);
  if(key&&key!==activeNetwork&&!account){
    activeNetwork=key;renderNetBar();updateSideNet();
  }
  if(requested&&key!==activeNetwork){
    mode.value='basic';preset=false;
    note(section.querySelector('.t1-choice'),'Requested chain unavailable or wallet connected. Select the matching network and Treasury mode.');
  }
}
if(location.pathname==='/deployment-wizard'&&query.get('treasury')==='1')showGuide();
render();
