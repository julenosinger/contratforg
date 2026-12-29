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
