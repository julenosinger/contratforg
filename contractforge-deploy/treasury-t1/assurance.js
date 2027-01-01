// Offline scope derivation shared with the verifier tools. No wallet requests.
export function routeModule(chain,domain,revision,emitter,u=ethers.utils){
  if(!/^[1-9][0-9]*$/.test(String(chain))||!BigInt(emitter))throw Error('Missing source identity');
  return u.keccak256(u.defaultAbiCoder.encode(['bytes32','uint256','uint32','uint32','address'],
    [u.id('Turbo Bridge'),chain,domain,revision,u.getAddress(emitter)]));
}
export function profileHash(chain,plan,u=ethers.utils){
  return u.keccak256(u.defaultAbiCoder.encode(['uint256','address[]','address','uint256','uint256','uint256'],
    [chain,plan.signers,plan.guardian,plan.threshold,plan.delay,plan.ttl]));
}
// Check a pinned block, then repeat before submission. No private constructor
// inputs are sent to a public fallback. RPC reads cannot prove proxy immutability.
export async function deploymentDependencies(plan,owner,provider,eth=ethers){
  const u=eth.utils;
  const block=await provider.getBlock('latest');
  if(!block?.hash||!Number.isSafeInteger(block.number))throw Error('Missing dependency checkpoint.');
  const tag={blockTag:block.number};
  const code=async address=>{
    const data=await provider.getCode(address,block.number);
    if(!data||data==='0x')throw Error('Missing dependency code at '+address);
    return u.keccak256(data);
  };
  const items=[];
  if(owner){
    const a=plan.parent;
    if(!a?.hash||!a.roles)throw Error('Compile the matching Governance Treasury first, then regenerate this Vault.');
    if(await code(owner)!==a.hash)throw Error('Governance runtime differs from compiled Treasury.');
    const g=new eth.Contract(owner,['function governanceProfile() view returns(bytes32)','function paused() view returns(bool)',
      'function pairedVault() view returns(address)','function directory() view returns(address)'],provider);
    if(await g.governanceProfile(tag)!==profileHash(plan.chain,a.roles,u)||await g.paused(tag)||
      await g.pairedVault(tag)!==eth.constants.AddressZero)throw Error('Unexpected governance roster, pause or prior pairing.');
    const occupied=new Set([...a.roles.signers,a.roles.guardian,owner].map(x=>x.toLowerCase()));
    if(plan.operations.some(x=>occupied.has(x.toLowerCase())))throw Error('Separate the operational and governance wallets before deployment.');
    items.push([owner,a.hash]);
    if(a.directory){
      const registry=await g.directory(tag);
      if(await code(registry)!==a.directory)throw Error('Registry runtime mismatch.');
      items.push([registry,a.directory]);
    }
  }
  for(const [address,expected] of plan.tokens){
    const hash=await code(address);
    const token=new eth.Contract(address,['function decimals() view returns(uint8)'],provider);
    const actual=Number(await token.decimals(tag));
    if(actual>36||(Number(expected)!==255 && actual!==Number(expected)))throw Error('Token precision mismatch at '+address);
    items.push([address,hash,actual]);
  }
  for(const address of plan.endpoints)items.push([address,await code(address)]);
  if((await provider.getBlock(block.number))?.hash!==block.hash)throw Error('Dependency checkpoint reorganized.');
  return u.id(JSON.stringify([plan.chain,items]));
}

// A detached report never changes settings or sends a transaction. The verifier
// list, chain and required quorum come from the local draft, never the report.
export function observationDigest(report,u=ethers.utils){
  const {chain,vault,height,anchor,manifest,validUntil}=report;
  if(![chain,height,validUntil].every(n=>Number.isSafeInteger(n)&&n>0)||
     ![manifest,anchor].every(x=>u.isHexString(x,32)&&BigInt(x))||!BigInt(vault))throw Error('Invalid checkpoint');
  return u.keccak256(u.defaultAbiCoder.encode(
    ['string','uint256','address','uint256','bytes32','bytes32','uint256'],
    ['ContractForge dependencies 4.7',chain,vault,height,anchor,manifest,validUntil]));
}
export function verifyObservation(report,{chain,vault,verifiers,quorum,now},u=ethers.utils){
  const digest=observationDigest(report,u);
  const members=new Set(verifiers.map(x=>u.getAddress(x)));
  if(report.chain!==chain||u.getAddress(report.vault)!==u.getAddress(vault)||
    !Number.isSafeInteger(now)||report.validUntil<=now||report.validUntil>now+3600||
    !Number.isInteger(quorum)||quorum<2||quorum>members.size||members.size>8||
    members.size!==verifiers.length||report.signatures.length!==quorum)throw Error('Stale or incompatible observation');
  const signers=report.signatures.map(sig=>u.verifyMessage(u.arrayify(digest),sig));
  if(new Set(signers).size!==quorum||signers.some(x=>!members.has(x)))throw Error('Independent signatures required');
  return digest;
}
