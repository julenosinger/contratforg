// Only the repository's pinned libraries execute as JS. Project code runs inside the local EVM.
globalThis.window=globalThis;
const loaded=import("/vendor/ethers/ethers-5.7.2.umd.min.js").then(()=>import("/lab-evm.js")).then(()=>import("./lab.js")).then(({Scenario})=>new Scenario());
self.onmessage=async({data})=>{
  try{
    const scenario=await loaded;
    const {op,artifacts,steps,count,balance,sequence,alias,slot}=data;
    let output;
    if(op==='demo')output=await scenario.demo(artifacts);
    else if(op==='deploy'){await scenario.reset(artifacts,count,balance);await scenario.deploy(steps);}
    else if(op==='snapshot')await scenario.snapshot();
    else if(op==='revert')await scenario.revert();
    else if(op==='inspect')output=await scenario.inspect(alias,slot);
    else if(op==='run'){
      if(!Array.isArray(sequence)||sequence.length>100)throw Error('Maximum 100 calls');
      for(const c of sequence)await scenario.call(c.alias,c.method,c.args,c.actor,c.expectRevert);
    } else throw Error('Unknown lab action');
    const accounts=await Promise.all(scenario.accounts.map(async address=>({address,wei:String(await scenario.lab.getBalance(address))})));
    postMessage({output,records:scenario.records,accounts,trace:scenario.trace.slice(-150)});
  }catch(e){postMessage({error:e.message});}
};
