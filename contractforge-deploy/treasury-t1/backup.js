// Only public constructor and policy fields belong in a portable Solidity file.
// Keep drafts, workspace state, live route responses and confirmations out.
export function backup(input){
  const wide=input.capacity==='unlimited';
  const out={kind:input.kind,name:input.name,chain:Number(input.chain),
    capacity:wide?'unlimited':'fixed',rolling:!!input.rolling};
  const copy=(target,obj,keys)=>{
    for(const k of keys)target[k]=String(obj[k]??'');
  };
  if(input.kind==='governance'){
    copy(out,input,['threshold','delay','ttl','guardian','signers','tokens','routes','max','daily']);
    if(!wide)copy(out,input,['hardMax','hardDaily','newCap']);
  }else{
    copy(out,input,['life','cap','verifiers','quorum','emitters','destinations','Admin','Guardian','Depositor','Operator','Settlement','Rebalancer']);
    out.policyDelay=String(input.policyDelay??86400);
    out.absoluteFee=String(input.absoluteFee||input.cap);
    out.linked=input.linked===true;
    out.contractOwner=wide||input.contractOwner===true;
    if(!out.linked)out.owner=input.owner;
    out.cctp=input.cctp===true;
    if(out.cctp){
      out.domains=[...(input.domains??[0])].sort((a,b)=>a-b);
      out.fastDomains=[...(input.fastDomains??[])].sort((a,b)=>a-b);
      out.routeCap=String(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure);
    }
    out.assets=input.assets.map(a=>{
      const b={symbol:a.symbol,token:a.native?'':a.token,native:a.native===true,
        deposit:a.deposit,withdraw:a.withdraw,fulfill:a.fulfill};
      copy(b,a,['decimals','minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments']);
      if(wide)b.withdrawal=String(a.withdrawal||a.single);
      else b.structural=String(a.structural||a.single);
      b.fees=Object.fromEntries(Object.keys(a.fees).sort().map(k=>[k,String(a.fees[k])]));
      return b;
    });
  }
  return out;
}
export function capsule(input){
  const text=JSON.stringify(backup(input));
  return '// CF-Treasury-4.5 '+ethers.utils.base64.encode(ethers.utils.toUtf8Bytes(text));
}
