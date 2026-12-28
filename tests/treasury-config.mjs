import {ethers} from 'ethers';
import {profile,permissions,risk,generate} from '../contractforge-deploy/treasury-t1/generator.js';
import fs from 'node:fs';
globalThis.ethers=ethers;
export const oz=JSON.parse(fs.readFileSync(new URL('../contractforge-deploy/studio/openzeppelin-5.4.0.json',import.meta.url)));
export const addr=i=>i===5?ethers.utils.computeAddress(ethers.utils.hexZeroPad('0x0a11ce',32)):ethers.utils.getAddress('0x'+ethers.utils.id('local test '+i).slice(-40));
export const gov={kind:'governance',name:'ElligenttTreasury',chain:5042,threshold:2,delay:60,ttl:3600,max:'1',daily:'2',signers:[1,2,3].map(addr).join('\n'),guardian:addr(4),confirmed:true};
export function config(chain=5042){
  const assets=profile(chain).map(a=>({...a,...Object.fromEntries(risk.map((k,i)=>[k,['10','25','5','80','100','200','70','50','100'][i]]))}));
  return {name:'ElligenttTreasuryVaultV2',chain,kind:'vault',linked:true,assets,confirmed:true,cap:500,life:7200,cctp:true,domains:[0,1,2,3,6,7],
    ...Object.fromEntries(permissions.map((k,i)=>[k,addr(i+5)])),destinations:addr(11)};
}
export function source(c){return generate(c,oz).code;}
