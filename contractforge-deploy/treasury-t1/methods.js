export const methods={
 'setAppFee(address,bytes32,bytes32,uint256,bool)':5,'bindVault(address)':1,'review(bytes32,bytes32)':2,
 'configureSource(uint256,address,bytes32,bytes32,address,address,uint256,bytes32,uint32)':9,
 'admitPair(uint32,address,address,bytes32,uint8,bytes32)':6,
 'admitDomain(uint32,uint256,address,address,address,bytes32)':6,
 'configureRoute(uint32,address,uint32,uint128,uint8,bool)':6,'setFulfillment(address,bool)':2,'addAsset(address,uint8,uint128,bytes32)':4,
 'respond(uint8,bool,bytes32)':3,'rotate(address,address,uint256)':3,'setScope(address,uint8,bytes32,uint256)':4,
 'approveRecovery(bytes32,address,uint256,bytes32)':4,'recoverToken(address,uint256)':2,'reconcile(address,uint256,bool)':3,
 'addOperator(address)':1,'removeOperator(address)':1,'addAuthorizedDepositor(address)':1,'removeAuthorizedDepositor(address)':1,
 'setTurboFeeBps(uint256)':1,'setFee(address,bytes32,uint256)':3,'pause()':0,'unpause()':0,'setStop(uint8,bool)':2,
 'transferOwnership(address)':1,'acceptOwnership()':0,'cancelOwnershipTransfer()':0,'setRole(uint8,address,bool)':3,
 'setDestination(address,bool)':2,'withdraw(address,uint256)':2,'withdrawUSDC(uint256)':1,'withdrawEURC(uint256)':1,
 'withdrawCirBTC(uint256)':1,'disburse(bytes32,uint256,bool)':3,'setRoute(uint32,bool)':2,'schedule(bytes32)':1,
 'updateRisk(address,uint256[10])':11,'updateGlobal(uint256,uint256)':2,'correctBinding(bytes32,bytes32,bytes32)':3,'closeAsset(address)':1,'unlockLiquidity(address,uint256,bytes32)':3
};
// Only the administrative selectors that differ with the amount representation change.
const wideMethods={...methods};
delete wideMethods['configureRoute(uint32,address,uint32,uint128,uint8,bool)'];
delete wideMethods['addAsset(address,uint8,uint128,bytes32)'];
wideMethods['configureRoute(uint32,address,uint32,uint256,uint8,bool)']=6;
wideMethods['addAsset(address,uint8,bytes32)']=3;
export const controlMethods=wide=>wide?wideMethods:methods;
export const allowed=(k,wide=false)=>Object.keys(controlMethods(wide)).some(sig=>ethers.utils.id(sig).slice(0,10)===k.toLowerCase());
