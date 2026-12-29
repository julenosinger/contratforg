// Native USDC identifiers from the Circle directory. No implicit EVM address conversion.
const identifiers={
  "5042": {
    "9": "0xbae207659db88bea0cbead6da0ed00aac12edcdda169e591cd41c94180b46f3b",
    "5": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    "25": "0x033068F6539f8e6e6b131e6B2B814e6c34A5224bC66947c47DaB9dFeE93b35fb",
    "27": "USDC-GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN",
    "8": "0xdba34672e30cb065b1f93e3ab55318768fd6fef66c15942c9f7cb846e2f900e7::usdc::USDC"
  },
  "5042002": {
    "9": "0x69091fbab5f7d635ee7ac5098cf0c1efbe31d68fec0f2cd565e8d168daf52832",
    "5": "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU",
    "25": "0x0512feAc6339Ff7889822cb5aA2a86C848e9D392bB0E3E237C008674feeD8343",
    "27": "USDC-GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5",
    "8": "0xa1ec7fc00a6f40db9693ad1415d0c193ad3906494428cf252621037bd7117e29::usdc::USDC"
  }
};
const formats=[
  [5,'Solana','V2 · Standard / Fast','finalized','instruction path'],
  [8,'Sui','V2 · Standard','checkpoint','event sequence'],
  [9,'Aptos','V2 · Standard','committed','event index'],
  [25,'Starknet','V2 · Standard / Fast','ACCEPTED_ON_L1','event index'],
  [27,'Stellar','V2 · Standard','closed ledger','operation and event']
];
export function candidates(chain){
  return formats.map(([domain,name,protocol,finality,event])=>({
    name,domain,protocol,finality,event,type:'Non-EVM',qualified:false,
    token:identifiers[chain][domain],decimals:domain===27?7:6,destination:chain
  }));
}
function check(ok){if(!ok)throw Error('Invalid native source evidence');}
function native58(value,size){
  const alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  check(typeof value==='string' && value.length<=size*2);
  let n=0n;
  for(const c of value){
    const i=alphabet.indexOf(c);check(i>=0);
    n=n*58n+BigInt(i);
  }
  check(n>0n && value.match(/^1*/)[0].length+Math.ceil(n.toString(16).length/2)===size);
  return value;
}
function stellar(value){
  check(/^[GC][A-Z2-7]{55}$/.test(value));
  let bits='';
  for(const c of value)bits+='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.indexOf(c).toString(2).padStart(5,'0');
  const bytes=bits.match(/.{8}/g).map(x=>parseInt(x,2));
  check(bytes[0]===48 || bytes[0]===16);
  let crc=0;
  for(const b of bytes.slice(0,33)){
    crc^=b<<8;
    for(let j=0;j<8;j++)crc=((crc<<1)^((crc&32768)?0x1021:0))&65535;
  }
  check(crc===bytes[33]+256*bytes[34]);
  return value;
}
function word(value,felt=false){
  check(typeof value==='string' && /^0x[0-9a-fA-F]{1,64}$/.test(value) && BigInt(value)>0n);
  if(felt)check(BigInt(value)<(1n<<251n)+17n*(1n<<192n)+1n);
  return '0x'+value.slice(2).toLowerCase().padStart(64,'0');
}
// Normalize and correlate an independently decoded event for review only.
// No conversion to a signed Order, even when the two supplied records match.
export function prepareOrigin(chain,domain,event,expected,utils){
  const r=candidates(chain).find(x=>x.domain===domain);
  check(r && event.finality===r.finality && event.success===true && event.token===r.token);
  const account=x=>domain===5?native58(x,32):domain===27?stellar(x):word(x,domain===25);
  const emitter=account(event.emitter),payer=account(event.payer);
  check(emitter===account(expected.emitter) && payer===account(expected.payer));
  if(domain===27)check(emitter.startsWith('C'));
  const transaction=domain===5?native58(event.transaction,64):domain===8?native58(event.transaction,32):
    domain===27?word('0x'+event.transaction):word(event.transaction,domain===25);
  const parts=String(event.position).split('.');
  check(parts.length<=(domain===5?8:domain===27?2:1) && (domain!==27||parts.length===2));
  check(parts.every(x=>/^(0|[1-9][0-9]{0,19})$/.test(x) && BigInt(x)<2n**64n));
  check(typeof event.amount==='string' && /^[1-9][0-9]{0,38}$/.test(event.amount));
  const units=BigInt(event.amount),scale=10n**BigInt(r.decimals-6);
  check(units%scale===0n && (units/scale).toString()===expected.gross);
  check(event.beneficiary===expected.beneficiary && event.intent===expected.intent);
  const position=parts.join('.');
  const operation=utils.id(JSON.stringify(['ContractForge native source',chain,domain,transaction,position]));
  return {...r,transaction,position,emitter,payer,operation,amount:expected.gross,intent:event.intent,beneficiary:event.beneficiary,executable:false};
}
