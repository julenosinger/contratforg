// Exact, opt-in migration of the two reference exports. No source execution or upload.
// Public role addresses are read from the file and never distributed with the preset.
import {profile,permissions} from './generator.js';
import {routes} from './routes.js';
const fingerprints={
  governance:'64236b8b3fa4bfa49fb2d7ac52b6d8d433707e39b939227a0184c0ab22d9d8c4',
  vault:'5561fe2399f412bcec1e0ade69c60fb341a82df3a82b08707b72c1559b446838'
};
export async function reference(kind,text){
  const code=text.replace(/\r\n?/g,'\n').trim().replace(/^```(?:solidity|sol)?\s*\n/i,'').replace(/\n```$/,'').trim();
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code));
  const hash=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
  const t41={
    governance:'2193e9d69c26feab1e95b16b79855a75152b60c666221306e245556e90446146',
    vault:'5a9cb7dd1d9279a6e1330aeb7eb63b4add4b9b4811241d6a10da8fc00f23d74a'
  };
  const t43=hash===({
    governance:'f24575e66a89b922fd13496c9b2cb2b8ce7c2e9735c495352defe09cd6ee3631',
    vault:'0f777afab1fe1473daaff25a9d0517002fd13678887ba83ada6f62b62675f5be'
  })[kind];
  const t42=t43||hash===({
    governance:'d2ca233e0e0adf616bb9571b936902c646f81ac251d616fbdde2837f788ab3e1',
    vault:'088e31f40170ca237af9ce5b9d4c2156e3ae9d08c81df80ccef5827241cbdccb'
  })[kind];
  if(!t42 && hash!==fingerprints[kind] && hash!==t41[kind])throw Error('This file does not match the T4, T4.1, T4.2 or T4.3 reference export for this mode. Draft unchanged.');
  const chain=5042;
  const base={chain,kind,confirmed:false,capacity:t42?'unlimited':'fixed'};
  const [usd,eur,btc]=profile(chain);
  if(kind==='governance')return {...base,name:'ElligenttTreasury',threshold:2,delay:86400,ttl:604800,
    guardian:code.match(/address public guardian = (0x\w+);/)[1],
    signers:Array.from(code.matchAll(/_member\((0x\w+), true\)/g),m=>m[1]).join('\n'),
    tokens:t42?eur.token+' 6 1000 5000\n'+btc.token+' 8 0.01 0.05':eur.token+' 6 1000 5000 1000000 10000000\n'+btc.token+' 8 0.01 0.05 10 100',
    max:'1000',daily:'5000',hardMax:'1000000',hardDaily:'10000000',rolling:true,newCap:'1000000',routes:''};
  const roles=Object.fromEntries(permissions.map(k=>[k,'']));
  for(const [,key,address] of code.matchAll(/_role\(Role\.(\w+),(0x\w+),true\)/g))roles[key]=address;
  const zero={minimum:'0',target:'0',emergency:'0',exposure:'0',maxPending:'0',maxPayment:'0',dailyPayments:'0'};
  const stable={single:'1000',daily:'5000',structural:'1000000'};
  return {...base,...roles,name:'ElligenttTreasuryVaultV2',linked:true,life:86400,cap:500,absoluteFee:'500',rolling:t42,
    verifiers:Array.from(code.matchAll(/verifier\[(0x\w+)\]=true/g),m=>m[1]).join('\n'),
    quorum:2,emitters:'',policyDelay:86400,domains:routes(chain).filter(x=>154357595343n>>BigInt(x.domain)&1n).map(x=>x.domain),
    fastDomains:[],routeCap:'10000',cctp:true,destinations:'',assets:[
      {...usd,...zero,...stable,exposure:'10000',maxPending:'10000',maxPayment:'1000',dailyPayments:'5000'},
      {...eur,...zero,...stable},{...btc,...zero,single:'0.01',daily:'0.05',structural:'10'}]};
}
