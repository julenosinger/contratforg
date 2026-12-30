import {routes,pairs,destination} from './routes.js';
import {limitAmount} from './generator.js';

// Proposal data only. Never assume the version, ETA, permission epoch or target address.
export function proposals(chain){
  const usd=destination(chain).token;
  return routes(chain).map(r=>({domain:r.domain,token:usd,symbol:'USDC',fast:r.fast,decimals:6}))
    .concat(pairs(chain).map(p=>({...p,fast:false})));
}
export function planChange(chain,index,version,action,limit,fast,wide=false){
  const lane=proposals(chain)[index];
  if(!lane||!/^(0|[1-9][0-9]{0,9})$/.test(version)||+version>4294967295||
    !Number.isInteger(action)||action<0||action>5||(!+version&&action!==0)||
    (action===0&&+version===4294967295))throw Error('Check the current on-chain version and action.');
  if(fast&&(!lane.fast||action!==0))throw Error('Fast requires an eligible USDC revision.');
  const cap=action===0?limitAmount(limit,lane.decimals,'Route exposure',wide):0n;
  if(action===0&&!cap)throw Error('A new revision needs a positive exposure cap.');
  const api=new ethers.utils.Interface(['function configureRoute(uint32,address,uint32,'+(wide?'uint256':'uint128')+',uint8,bool)','function schedule(bytes32)']);
  const data=api.encodeFunctionData('configureRoute',[lane.domain,lane.token,version,cap,action,fast]);
  const hash=ethers.utils.keccak256(data);
  const steps=[{target:'Vault.evidence()',data}];
  if(action!==2&&action!==3)steps.unshift({target:'Vault',data:api.encodeFunctionData('schedule',[hash]),wait:'POLICY_DELAY after schedule executes'});
  return {chain,capacity:wide?'unlimited':'fixed',lane,version,action,cap:cap.toString(),fast,hash,steps,qualification:'Pending. Verify targets, policy version, risk and open obligations before each proposal.'};
}

// Offline plan. Changing this worksheet does not add a constructor privilege.
export function planSource(c,row){
  const [origin,symbol,app,service,remote,token,amount,review,version,...more]=row.trim().split(/\s+/);
  const chain=BigInt(c.chain);
  const asset=c.assets.find(a=>a.symbol===symbol);
  const u=ethers.utils;
  if(more.length||!asset||!/^[1-9]\d*$/.test(origin)||BigInt(origin)===chain||
    !/^(0|[1-9]\d*)$/.test(version)||BigInt(version)>=4294967295n)
    throw Error('Check the source chain, configured asset and previous version.');
  if([app,service,review].some(x=>!u.isHexString(x,32)||BigInt(x)===0n))
    throw Error('Provide nonzero bytes32 application, service and review IDs.');
  const local=asset.native?ethers.constants.AddressZero:u.getAddress(asset.token);
  if([5042n,5042002n].includes(chain)&&local==='0x3600000000000000000000000000000000000000')
    throw Error('Arc USDC cannot use a dynamic funded policy.');
  if(!BigInt(u.getAddress(remote))||!BigInt(u.getAddress(token)))throw Error('Enter real source addresses.');
  const cap=limitAmount(amount,asset.decimals,'Source exposure',c.capacity==='unlimited');
  const api=new u.Interface(['function configureSource(uint256,address,bytes32,bytes32,address,address,uint256,bytes32,uint32)','function schedule(bytes32)']);
  const data=api.encodeFunctionData('configureSource',[origin,local,app,service,remote,token,cap,review,version]);
  const key=u.keccak256(u.defaultAbiCoder.encode(['uint256','address','bytes32'],[origin,local,app]));
  const steps=[{target:c.cctp?'Vault.evidence().registry()':'Vault.evidence()',data}];
  if(!c.cctp)steps.unshift({target:'Vault',data:api.encodeFunctionData('schedule',[u.keccak256(data)]),wait:'POLICY_DELAY'});
  return {destination:c.chain,key,previous:version,cap:String(cap),steps,requires:'Contract governance, approved selectors and timelock. Verify the current version and read the commitment after execution.'};
}
