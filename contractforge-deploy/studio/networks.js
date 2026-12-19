// Canonical HyperEVM WHYPE per hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/wrapped-hype
// From BalancaProtocol b51fb87, multi/registry.js and balances/common.js
export const tokens={
  "998": {
    "usdc": "0x2B3370eE501B4a559b57D449569354196457D8Ab",
    "wrapped": null,
    "whype": "0x5555555555555555555555555555555555555555",
    "infoURL": "https://api.hyperliquid-testnet.xyz/info"
  },
  "999": {
    "usdc": "0xb88339CB7199b77E23DB6E890353E22632Ba630f",
    "wrapped": null,
    "whype": "0x5555555555555555555555555555555555555555",
    "infoURL": "https://api.hyperliquid.xyz/info"
  },
  "5042": {
    "eurc": "0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1",
    "usdc": "0x3600000000000000000000000000000000000000",
    "wrapped": null
  },
  "99801": {
    "usdc": "0x7D29d8047B905000459c0E80c34a26CeedcB47b2",
    "wrapped": "0xCD57F65c2B0e5881CFC2E609F7CD53b746E1F234"
  },
  "99901": {
    "usdc": "0xb47c4C8F73F009CC0C0d3f92B388d13E293F0B65",
    "wrapped": "0xbA876237B0F021A6c6D852d6c26E107997cC5E81"
  },
  "5042002": {
    "eurc": "0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a",
    "usdc": "0x3600000000000000000000000000000000000000",
    "wrapped": null
  }
};
import {check} from './project.js';
import {address,checkChain} from './deployment.js';
export async function probe(call,net,base,quote){
  const t=tokens[net.chainIdDec];check(t,'No verified Balança pair for this network');
  check(address(quote)===address(t.usdc) && address(quote)!==address(base),'Expected registered USDC and a different base');
  if(t.wrapped)check(address(base)===address(t.wrapped),'Expected registered WHYPE');
  await checkChain(call,net);
  const block=await call('eth_blockNumber',[]);
  async function digits(to){
    check((await call('eth_getCode',[to,block])).length>2,'Missing token code');
    const raw=await call('eth_call',[{to,data:'0x313ce567'},block]);
    check(/^0x[0-9a-f]{64}$/i.test(raw),'Invalid decimals');
    return Number(BigInt(raw));
  }
  const [a,b]=await Promise.all([digits(base),digits(quote)]);
  if(t.eurc&&address(base)===address(t.eurc))check(a===6,"Registered EURC must have six decimals");
  check(b===6 && a<=18 && (!(t.wrapped||t.whype===base) || a===18),'Invalid token precision');
  await checkChain(call,net);
  return {block:Number(BigInt(block)),decimals:a};
}
export async function hyperRead(net,call,asset){
  const url=tokens[net.chainIdDec]?.infoURL;check(url,'Select HyperEVM');
  await checkChain(call,net);
  const res=await fetch('/api/studio?chain='+net.chainIdDec+'&market=meta',{method:'POST',credentials:'omit',redirect:'error',headers:{'Content-Type':'application/json'},body:'{"type":"meta"}',signal:AbortSignal.timeout(10000)});
  check(res.ok,'Metadata unavailable');
  const {universe}=await res.json();
  const markets=universe.filter(m=>m.name===asset && !m.isDelisted);
  check(markets.length===1,'Unknown or ambiguous perpetual');
  const index=universe.indexOf(markets[0]),d=markets[0].szDecimals;
  check(Number.isInteger(d) && d>=0 && d<=6,'Unsupported price scale');
  const snap=await priceSnapshot(net,call,index,d);
  return {asset,index,...snap};
}
// Retry only a read-only snapshot. Never combine two heights or reuse a stale price.
export async function priceSnapshot(net,call,index,d){
 check(tokens[net.chainIdDec]?.infoURL&&Number.isSafeInteger(index)&&index>=0&&Number.isInteger(d)&&d>=0&&d<=6,'Invalid HyperEVM market');
 for(let attempt=0;attempt<2;attempt++){
  await checkChain(call,net);
  try{
   const b=await call('eth_getBlockByNumber',['latest',false]);
   check(/^0x[0-9a-f]{64}$/i.test(b?.hash)&&/^0x[0-9a-f]+$/i.test(b.number),'Missing HyperEVM block');
   const price=async id=>{
    const raw=await call('eth_call',[{to:'0x'+id.padStart(40,'0'),data:'0x'+index.toString(16).padStart(64,'0')},b.number]);
    check(/^0x[0-9a-f]{64}$/i.test(raw) && BigInt(raw)>0n && BigInt(raw)<2n**64n,'Invalid L1Read response');
    return BigInt(raw)*10n**BigInt(12+d);
   };
   const [oracle,mark]=await Promise.all([price('807'),price('806')]);
   const verified=await call('eth_getBlockByNumber',[b.number,false]);
   check(verified?.hash===b.hash&&verified.number===b.number,'L1Read block reorganized');
   await checkChain(call,net);
   const age=Date.now()-Number(BigInt(b.timestamp))*1000;
   check(age>=-2000 && age<=15000,'Stale HyperEVM observation');
   const distance=mark>oracle?mark-oracle:oracle-mark;
   return {block:b.number,hash:b.hash,scale:18,oracle:String(oracle),mark:String(mark),withinBand:distance*100n<=oracle};
  }catch(e){
   if(attempt||/chain|reorganized|Invalid|Stale/i.test(e.message))throw e;
  }
 }
}
export async function writer(net,call){
  check(tokens[net.chainIdDec]?.infoURL,'Select HyperEVM');
  await checkChain(call,net);
  const to='0x3333333333333333333333333333333333333333';
  const code=await call('eth_getCode',[to,'latest']);
  return {address:to,codePresent:code!=='0x',action:'No action sent'};
}

// The HyperCore user flag lives outside the EVM. Never change the owner's setting.
export async function blockPolicy(call,net,wallet){
 if(!tokens[net.chainIdDec]?.infoURL)return null;
 const enabled=await call('eth_usingBigBlocks',[address(wallet)]);
 check(typeof enabled==='boolean','Cannot verify HyperEVM block preference');
 const fee=await call(enabled?'eth_bigBlockGasPrice':'eth_gasPrice',[]);
 return {enabled,feeWei:BigInt(fee).toString(),advice:enabled?'Large blocks enabled. Review gas and restore fast blocks after deployment.':'The AMM exceeds a 3M gas block. Select big blocks in Hyperliquid (evmUserModify) before deploying. Only the owner can change this preference.'};
}
