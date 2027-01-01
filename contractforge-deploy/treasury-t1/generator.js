import {capsule} from "./backup.js";
import {allowed} from './methods.js';
import {routes,destination,pairs} from './routes.js';
import {governance} from './governance.js';
import {vault} from './vault.js';

// Arc contract directory. Addresses are chain-scoped, including testnet.
export const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
export const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
export const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
export const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
export function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
const UINT256=(1n<<256n)-1n;
export function units(value,decimals,wide=false){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount',wide?UINT256:undefined);
}
export function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k,c.unlimited));
  const withdrawal=c.unlimited?limitAmount(a.withdrawal||a.single,decimals,s+' withdrawal',true):limits[4];
  const structural=c.unlimited?undefined:limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(c.unlimited||structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && withdrawal>0n && daily>=withdrawal && (!c.unlimited||daily>=payment) && pending<=exposure &&
    payment<=pending && (c.unlimited||payment<=single) && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,withdrawal,structural,values:[decimals,...flags,...limits],fees};
}
export function limitAmount(value,decimals,label,wide=false){
  try{return units(value,decimals,wide);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
export function tokenRows(input){
  const known=profile(Number(input.chain)),wide=input.capacity==='unlimited';
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(!wide||cols.length!==5,label+': remove both fixed ceilings in Unlimited mode');
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units',wide?UINT256:undefined):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j],wide));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
export function generate(input,oz){
  check(input.capacity===undefined || ['fixed','unlimited'].includes(input.capacity),'Choose a valid financial capacity mode');
  const c={unlimited:input.capacity==='unlimited',name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  c.authority='ContractForge Governance V4.6 '+(c.unlimited?'Unlimited':'Fixed');
  c.amountType=c.unlimited?'uint256':'uint128';
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['ICandidate','IGovernanceProfile','IVaultLink','IEvidenceLink','ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap',c.unlimited);
    c.daily=limitAmount(input.daily,18,'Native daily cap',c.unlimited);
    if(!c.unlimited){
      c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
      c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
      c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    }
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.unlimited||(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax),'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k,c.unlimited) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.unlimited||c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Initial operational fee limit',2000);
    c.absoluteFee=number(input.absoluteFee===''||input.absoluteFee==null?input.cap:input.absoluteFee,'Absolute structural fee ceiling',2000,c.cap);
    c.rolling=input.rolling===true;
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure',c.unlimited);
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    // A blank list denies ingress until a scoped policy is approved.
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge '+'T4.6'+' | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+capsule(input)+'\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  const roles=c.signers?{signers:c.signers,guardian:c.guardian,threshold:String(c.threshold),delay:String(c.delay),ttl:String(c.ttl)}:undefined;
  const operations=c.roles?[...c.roles.map(x=>x[1]),...c.verifiers]:[];
  return {roles,operations,initialOwner:!c.linked&&(c.cctp||c.unlimited)&&c.owner||undefined,name:c.name,capacity:c.unlimited?'unlimited':'fixed',code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}
