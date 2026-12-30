// Parse bounded, static constructor statements. This is only a candidate.
// The caller must reproduce the ENTIRE original source using a pinned generator.
export function recoverFields(code,kind){
  const get=re=>code.match(re)[1];
  const amount=(x,d)=>ethers.utils.formatUnits(x,Number(d)).replace(/\.0$/,'');
  const list=(re,fn=m=>m[1])=>Array.from(code.matchAll(re),fn).join('\n');
  const wide=code.includes('UNLIMITED_STRUCTURAL_CAPACITY=true');
  const c={kind,name:get(/contract (\w+) is ReentrancyGuard \{/),
    chain:Number(get(/require\(block\.chainid\s*==\s*(\d+)\);/)),
    capacity:wide?'unlimited':'fixed',rolling:code.includes('ROLLING=true')||code.includes('function rollingSpent(')};
  if(kind==='governance'){
    c.threshold=get(/public threshold = (\d+);/);
    c.delay=get(/DELAY = (\d+);/);
    c.ttl=get(/TTL = (\d+);/);
    c.guardian=get(/public guardian = (0x\w+);/);
    c.signers=list(/_member\((0x\w+), true\);/g);
    c.routes=list(/_route\((0x\w+), (0x\w+), true\);/g,m=>m[1]+' '+m[2]);
    const entries=Array.from(code.matchAll(/_asset\((address\(0\)|0x\w+),([\d ,]+)\);/g));
    const [,native,values]=entries.shift();
    if(native!=='address(0)')throw Error();
    const [one,day,,max,total]=values.split(',').map(x=>x.trim());
    c.max=amount(one,18);c.daily=amount(day,18);
    if(!wide){
      c.hardMax=amount(max,18);c.hardDaily=amount(total,18);
      c.newCap=get(/period<=(\d+) \* uint256/);
    }
    c.tokens=entries.map(([,token,row])=>{
      const [one,day,d,...rest]=row.split(',').map(x=>x.trim());
      return (d==='255'?[token,one,day]:[token,d,...[one,day,...rest].map(x=>amount(x,d))]).join(' ');
    }).join('\n');
    return c;
  }
  c.quorum=get(/public threshold=(\d+);/);
  c.owner=get(/\n        owner=(\w+);/);
  c.linked=c.owner==='initialGovernance';
  c.contractOwner=code.includes('&& owner.code.length>0');
  c.verifiers=list(/verifier\[(0x\w+)\]=true;/g);
  c.emitters=list(/emitter\[(\d+)\]=(0x\w+);/g,m=>m[1]+' '+m[2]);
  c.destinations=list(/_destination\((0x\w+),true\);/g);
  for(const [,role,a] of code.matchAll(/_role\(Role\.(\w+),(0x\w+),true\);/g))
    c[role]=c[role]?c[role]+'\n'+a:a;
  c.policyDelay=get(/POLICY_DELAY=(\d+);/);
  c.life=get(/MAX_LIFETIME = (\d+);/);
  c.absoluteFee=get(/MAX_FEE = (\d+);/);
  c.cap=code.match(/public feeLimit=(\d+);/)?.[1]??c.absoluteFee;
  const seed=code.match(/registry.seed\((\d+),(\d+),(\d+)\);/);
  c.cctp=!!seed;
  if(seed){
    const bits=x=>Array.from({length:256},(_,i)=>i).filter(i=>BigInt(x)>>BigInt(i)&1n);
    c.domains=bits(seed[1]);c.fastDomains=bits(seed[2]);c.routeCap=amount(seed[3],6);
  }
  c.assets=[];
  const rows=/_register\((address\(0\)|0x\w+),"(\w+)",Policy\((\d+),(\w+),(\w+),(\w+),(\w+),\[uint256\((\d+)\),([\d,]+)\]\)\);\n        _fees(\d+)\([^,\n;]+(?:,(\d+))?\);/g;
  for(const [,token,symbol,d,dep,wd,ful,hard,min,values,index,packed] of code.matchAll(rows)){
    if(c.assets.length>=8||index.length>2)throw Error();
    const [minimum,target,emergency,exposure,maxPending,maxPayment,dailyPayments,single,withdrawal,daily]=
      [min,...values.split(',')].map(x=>amount(x,d));
    const native=token==='address(0)';
    const fees={};
    const body=code.split('function _fees'+index+'(')[1].split('}')[0];
    for(const [,name,value,shift] of body.matchAll(/_rate\(asset,keccak256\("([^"]+)"\),(?:([0-9]+)|\(table>>(\d+)\)&4095)\);/g))
      fees[name]=value??String((BigInt(packed)>>BigInt(shift))&4095n);
    c.assets.push({token:native?'':token,symbol,decimals:d,native,deposit:dep==='true',withdraw:wd==='true',fulfill:ful==='true',
      minimum,target,emergency,exposure,maxPending,maxPayment,dailyPayments,single,withdrawal,daily,fees,
      structural:wide?'':amount(hard,d)});
  }
  return c;
}
