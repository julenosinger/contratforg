// Only one pending decision, with native dialog focus containment and Escape.
export function decide(title,body,action,detail=''){
  if(document.querySelector('dialog.t1-decision'))return Promise.resolve(false);
  const previous=document.activeElement;
  const dialog=document.createElement('dialog');
  dialog.className='t1-decision';
  const add=(tag,text,parent=dialog)=>{
    const child=document.createElement(tag);
    child.textContent=text;parent.append(child);return child;
  };
  add('h3',title).id='treasury-decision-title';
  dialog.setAttribute('aria-labelledby','treasury-decision-title');
  add('p',body).id='treasury-decision-info';
  dialog.setAttribute('aria-describedby','treasury-decision-info');
  if(detail){
    const pre=add('pre',detail);pre.tabIndex=0;
    pre.setAttribute('aria-label','Draft comparison');
  }
  const controls=add('div','');
  const cancel=add('button','Cancel',controls),ok=add('button',action,controls);
  cancel.className='btn btn-ghost';ok.className='btn btn-primary';
  cancel.autofocus=true;
  return new Promise(resolve=>{
    cancel.onclick=()=>dialog.close();
    ok.onclick=()=>{ok.disabled=true;dialog.close('yes');};
    dialog.onclose=()=>{
      dialog.remove();
      if(previous?.isConnected)previous.focus();
      resolve(dialog.returnValue==='yes');
    };
    document.body.append(dialog);dialog.showModal();
  });
}
