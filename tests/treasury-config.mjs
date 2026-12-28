import {ethers} from 'ethers';
import {profile,permissions,risk,generate} from '../contractforge-deploy/treasury-t1/generator.js';
import fs from 'node:fs';
globalThis.ethers=ethers;
export const oz=JSON.parse(fs.readFileSync(new URL('../contractforge-deploy/studio/openzeppelin-5.4.0.json',import.meta.url)));
export const addr=i=>i===5?ethers.utils.computeAddress(ethers.utils.hexZeroPad('0x0a11ce',32)):ethers.utils.getAddress('0x'+ethers.utils.id('local test '+i).slice(-40));
export const gov={kind:'governance',name:'ElligenttTreasury',chain:5042,threshold:2,hardMax:"3",hardDaily:"5",delay:60,ttl:3600,max:'1',daily:'2',signers:[1,2,3].map(addr).join('\n'),guardian:addr(4),confirmed:true};
export function config(chain=5042){
  const assets=profile(chain).map(a=>({...a,...Object.fromEntries(risk.map((k,i)=>[k,['10','25','5','80','100','200','70','50','100'][i]]))}));
  return {name:'ElligenttTreasuryVaultV2',chain,kind:'vault',linked:true,
    verifiers:[0xb001,0xb002,0xb003].map(n=>ethers.utils.computeAddress(ethers.utils.hexZeroPad(ethers.utils.hexlify(n),32))).join('\n'),
    quorum:2,emitters:'8453 '+addr(17),assets,confirmed:true,cap:500,life:7200,cctp:true,domains:[0,1,2,3,6,7],
    ...Object.fromEntries(permissions.map((k,i)=>[k,addr(i+5)])),destinations:addr(11)};
}
export function source(c){return generate(c,oz).code;}

// Public user-supplied fixture. Do not import into the builder or use test roles in production.
export const real={...gov,hardMax:"1000",hardDaily:"5000",delay:86400,ttl:604800,max:'1000',daily:'5000',guardian:'0x4527c601cf8972dD984021962596c7C181Cf4657',signers:['0x01dE545e8Fea5EcAAb78eC2C09E6D98117f7687d','0xBBE4Bf2D53A4A752c0eF21573FA0162BddafCD12','0x9ef4482f8871245ab2b36d213970CfCFC0CD835a'].join('\n'),tokens:'0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1 6 1000 5000\n0x171A4217b86A807A64eB94757Db6849fb4bDbAA0 8 0.01 0.05'};
