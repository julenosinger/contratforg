import {planChange,proposals} from './planning.js';
import {routes,pairs,destination} from './routes.js';

import {candidates} from './origins.js';

export function catalog(root,c,{add,note,button,actions,save,update}){
  const rows=routes(c.chain),extras=pairs(c.chain);
  const summary=note(root,'');
  const form=add(root,'div','field');
  const search=add(form,'input');
  search.id='t1-search';search.placeholder='Search network, domain, chain or asset';
  search.setAttribute('aria-label',search.placeholder);
  const filter=add(form,'select');
  filter.setAttribute('aria-label','Route category');
  for(const name of ['All','EVM','Non-EVM','Fast eligible','Selected','Other environment'])add(filter,'option','',name);
  const bar=actions(root);
  const select=arr=>{c.domains=arr.map(r=>r.domain);c.fastDomains=[];update();draw();};
  button(bar,'Select qualified',()=>select(rows.filter(r=>r.qualified))).disabled=!rows.some(r=>r.qualified);
  button(bar,'All EVM for review',()=>select(rows));
  button(bar,'Clear USDC',()=>select([]));
  button(bar,'Export routes',()=>save('Arc-'+c.chain+'.routes.json',JSON.stringify({
    version:4,destination:destination(c.chain),qualification:'Pending',selected:rows.filter(r=>c.domains.includes(r.domain)),
    capacity:c.capacity,fast:c.fastDomains,capUSDC:c.routeCap||c.assets.find(a=>a.symbol==='USDC')?.exposure,
    inactiveCCTPx:extras,planningOnly:candidates(c.chain).filter(r=>c.planning.includes(r.domain))
  },null,2)));
  note(root,'No financially qualified routes yet. EVM selection seeds USDC for local review. CCTPx pairs require separate governance. Non-EVM selections are planning notes only.');
  const list=add(root,'div');list.id='t1-list';list.style.maxHeight='26rem';list.style.overflow='auto';
  function box(parent,key,d,title,disabled=false){
    const label=add(parent,'label','t1-check',title);
    const input=document.createElement('input');
    input.type='checkbox';input.id='t1-'+({domains:'domain',planning:'plan',fastDomains:'fast'}[key])+'-'+d;
    label.prepend(input);
    input.checked=!disabled&&c[key].includes(d);input.disabled=disabled;
    input.onchange=()=>{
      c[key]=input.checked?[...c[key],d].sort((a,b)=>a-b):c[key].filter(n=>n!==d);
      if(key==='domains'&&!input.checked)c.fastDomains=c.fastDomains.filter(n=>n!==d);
      update();draw();
    };
  }
  function draw(){
    const f=filter.value,other=f==='Other environment',chain=other?(c.chain===5042?5042002:5042):c.chain;
    list.replaceChildren();
    summary.textContent='Arc '+(chain===5042?'Mainnet':'Testnet')+' · domain 26 · chain '+chain+(other?' · read only':
      ' · '+c.domains.length+' / '+rows.length+' USDC selected · '+c.fastDomains.length+' Fast opt-ins · '+extras.length+' inactive CCTPx pairs');
    for(const r of [...routes(chain),...candidates(chain)]){
      const d=r.domain,plan=!r.chain,selected=(plan?c.planning:c.domains).includes(d);
      if((f==='Selected'&&(!selected||other))||(f==='Fast eligible'&&!r.fast)||(['EVM','Non-EVM'].includes(f)&&f!==r.type))continue;
      const tokens=pairs(chain).filter(x=>x.domain===d).map(x=>x.symbol);
      const title=r.name+' · domain '+d+' · '+r.type+(plan?' · plan only':' · chain '+r.chain);
      const info='USDC · '+(plan?r.protocol+' · Arc unverified':'Arc · Standard'+(r.fast?' / Fast':' only'))+
        (tokens.length?' · CCTPx inactive: '+tokens.join(', '):'')+' · validation pending';
      if(!(title+' '+info).toLowerCase().includes(search.value.trim().toLowerCase()))continue;
      const row=add(list,'div','field');row.dataset.network=d;
      box(row,plan?'planning':'domains',d,title,other);
      note(row,info);
      if(!other&&selected&&r.fast)box(row,'fastDomains',d,'Also permit Fast · 1000');
    }
    if(!list.children.length)note(list,'No matching networks.');
  }
  search.oninput=filter.onchange=draw;
  editor(root,c,{add,note,button,actions,save});
  draw();
}

function editor(root,c,{add,note,button,actions,save}){
  const panel=add(root,'details','bld-block');
  add(panel,'summary','','Prepare a route change');
  note(panel,'Read-only proposal helper for a Vault with the selected capacity mode. This does not edit the constructor. Read the version from directory.route(evidence, domain, token, version). Use 0 only for a new pair.');
  function field(label,type='input'){
    const wrap=add(panel,'div','field');
    const title=add(wrap,'label','',label);
    const el=add(wrap,type);
    el.id='t1-plan-'+panel.children.length;
    title.htmlFor=el.id;
    return el;
  }
  const list=proposals(c.chain);
  const pair=field('Source and asset','select');
  for(const p of list)add(pair,'option','',routes(c.chain).find(r=>r.domain===p.domain).name+' · '+p.domain+' · '+p.symbol);
  const version=field('Current route version');
  const action=field('Operation','select');
  for(const s of ['Stage new revision','Activate or resume','Suspend starts','Isolate payments and mints','Retire after settlement','Allow late receipts only (retired)'])add(action,'option','',s);
  const limit=field('Maximum gross exposure in tokens');
  const fast=field('Permit Fast as well');fast.type='checkbox';
  function refresh(){
    limit.parentElement.hidden=action.selectedIndex!==0;
    fast.parentElement.hidden=limit.parentElement.hidden||!list[pair.selectedIndex].fast;
    if(fast.parentElement.hidden)fast.checked=false;
    message.textContent='';
  }
  pair.onchange=action.onchange=refresh;
  button(actions(panel),'Export proposal data',()=>{
    try{
      const plan=planChange(c.chain,pair.selectedIndex,version.value,action.selectedIndex,limit.value,fast.checked,c.capacity==='unlimited');
      save('Arc-'+c.chain+'-domain-'+plan.lane.domain+'.proposal.json',JSON.stringify(plan,null,2));
      message.textContent='Draft only · '+plan.steps.length+' step(s) · '+plan.hash;
    }catch(err){message.textContent=err.message;}
  });
  const message=note(panel,'');refresh();
}
