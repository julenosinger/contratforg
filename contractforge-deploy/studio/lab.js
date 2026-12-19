import {check} from './project.js';
import {creation,resolveArgs,planCheck,verifyRuntime} from './deployment.js';

const u=()=>globalThis.ethers.utils;
const printable=v=>v?._isBigNumber?v.toString():Array.isArray(v)?v.map(printable):v;
export class Scenario {
  async reset(artifacts,count=9,balance='100'){
    check(Number.isInteger(count) && count>=1 && count<=24,'Choose 1–24 local accounts');
    this.lab=await LabEVM.Lab.create({chainId:31337});
    this.artifacts=artifacts;this.refs=Object.create(null);this.contracts={};
    this.records=[];this.trace=[];this.snap=null;
    this.accounts=Array.from({length:count},(_,i)=>u().getAddress(u().hexZeroPad(u().hexlify(0x1001+i),20)));
    for(const actor of this.accounts)await this.lab.setBalance(actor,u().parseEther(balance).toString());
  }
  async deploy(steps){
    planCheck(steps,this.artifacts);
    for(const s of steps){
      const a=this.artifacts[s.contract],args=resolveArgs(s.args,this.refs);
      const from=this.accounts[0],data=creation(a,args);
      const r=await this.lab.tx({from,data});
      check(r.ok && r.created,'Local creation reverted: '+s.alias+' '+r.error);
      const code=await this.lab.getCode(r.created);
      this.refs[s.alias]=r.created;
      this.contracts[s.alias]=a.id;
      this.records.push({environment:'local',chainId:31337,alias:s.alias,address:r.created,contract:a.id,
        constructorArguments:args,runtimeBytecodeHash:verifyRuntime(a,code),block:String(this.lab.number),gas:String(r.gasUsed)});
    }
  }
  async call(alias,method,args=[],actor=0,expectRevert=false){
    const a=this.artifacts[this.contracts[alias]];
    check(a && this.accounts[actor],'Unknown alias or local account');
    const iface=new (u().Interface)(a.abi);
    const fn=iface.getFunction(method),read=['pure','view'].includes(fn.stateMutability);
    const opts={from:this.accounts[actor],to:this.refs[alias],data:iface.encodeFunctionData(fn,resolveArgs(args,this.refs))};
    const r=await (read?this.lab.staticCall(opts):this.lab.tx(opts));
    const events=[];
    for(const log of r.logs){
      const emitter=Object.keys(this.refs).find(k=>this.refs[k].toLowerCase()===log.address.toLowerCase());
      try {
        const item=new (u().Interface)(this.artifacts[this.contracts[emitter]].abi).parseLog(log);
        events.push({emitter,name:item.name,args:printable(item.args)});
      } catch { events.push(log); }
    }
    check(r.ok!==expectRevert,alias+'.'+method+(expectRevert?' unexpectedly succeeded':' reverted · '+r.returnData.slice(0,256)));
    const result=r.ok && read?printable(iface.decodeFunctionResult(fn,r.returnData)):[];
    this.trace.push({alias,method,actor,gas:String(r.gasUsed),result,events,reverted:!r.ok});
    return result;
  }
  async snapshot(){
    this.snap={root:await this.lab.stateManager.getStateRoot(),time:this.lab.timestamp,block:this.lab.number,trace:this.trace.length};
  }
  async revert(){
    check(this.snap,'Take a snapshot first');
    await this.lab.stateManager.setStateRoot(this.snap.root);
    this.lab.timestamp=this.snap.time;this.lab.number=this.snap.block;this.trace.length=this.snap.trace;
  }
  async inspect(alias,slot){
    check(this.refs[alias],'Unknown contract alias');
    const addr=new this.lab.coinbase.constructor(u().arrayify(this.refs[alias]));
    const value=await this.lab.stateManager.getStorage(addr,u().arrayify(u().hexZeroPad(u().hexlify(BigInt(slot)),32)));
    return {slot,value:u().hexZeroPad(u().hexlify(value),32),nativeBalance:String(await this.lab.getBalance(this.refs[alias]))};
  }
  async demo(artifacts){
    await this.reset(artifacts);
    const [treasury,guardian,reporter,verifier,trader,dedicated,reconciler,operator]=this.accounts;
    const unit=10n**18n;
    await this.deploy([
      {alias:'base',contract:'Mock.sol:Mock',args:[18]},
      {alias:'usd',contract:'Mock.sol:Mock',args:[6]},
      {alias:'amm',contract:'BalancaAMM.sol:BalancaAMM',args:['$base','$usd',treasury,guardian,reporter,verifier,String(50n*unit),String(5n*unit)]},
      {alias:'hedge',contract:'HedgeMandate.sol:HedgeMandate',args:['$amm',dedicated,reconciler]}
    ]);
    const run=this.call.bind(this);
    await run('amm','resume',[],4,true);
    await run('amm','setLimits',['0',String(100n*unit),String(100n*unit),String(50n*unit),String(200n*unit)]);
    await run('hedge','setRisk',[String(50n*unit),String(50n*unit),'1',String(50n*unit)]);
    await run('amm','bindMandate',['$hedge']);
    const [market]=await run('hedge','marketId');
    const at=BigInt(this.lab.timestamp);
    const first=[dedicated,market,1,0,1000,String(at-1n),u().id('lab exchange observation')];
    const second=[dedicated,market,1,0,1000,String(at),u().id('lab independent observation')];
    await run('hedge','attestPosition',[first],1);
    await run('hedge','reconcilePosition',[first[6],second],1,true);
    await run('hedge','reconcilePosition',[first[6],second],6);
    check((await run('hedge','marginFresh'))[0],'Missing initial position check');
    await run('amm','resume');
    for(const [token,n] of [['base',50n*unit],['usd',20000000000n]]){
      await run(token,'approve',['$amm',String(n)]);
      await run('amm','deposit',['$'+token,String(n)]);
    }
    await run('usd','transfer',[trader,'1000000000']);
    await run('usd','approve',['$amm','1000000000'],4);
    const time=String(this.lab.timestamp);
    await run('amm','attest',['100000000',time],3);
    await run('amm','observe',[[100000000,100000000,String(100n*unit),time,10,4,2,-1]],2);
    const [q]=await run('amm','quote',[true,String(unit)]);
    const params=[true,String(unit),q[0],q[1],String(this.lab.timestamp+25n),q[5],0];
    const payload=new (u().Interface)(artifacts['BalancaAMM.sol:BalancaAMM'].abi).encodeFunctionData('swap',params);
    await run('usd','setHook',['$amm',payload]);
    await run('amm','swap',params,4,true);
    await run('usd','setHook',[ethers.constants.AddressZero,'0x']);
    await run('amm','swap',params,4);
    const swap=this.trace.at(-1).events.find(e=>e.name==='Swap');
    check(swap && swap.args[3]===String(unit),'Missing swap receipt');
    await run('amm','swap',params,4,true);
    check((await run('base','balanceOf',[trader]))[0]===String(unit),'Token balance mismatch');
    for(const token of ['$base','$usd']){
      const [actual,tracked]=await run('amm','reconcile',[token]);
      check(actual===tracked,'Custody mismatch');
    }
    await run('hedge','configure',[operator,String(this.lab.timestamp+120n),String(unit)]);
    const [rev]=await run('amm','revision');
    await run('hedge','propose',[swap.args[0],rev,String(-unit)],7);
    const fill=[swap.args[0],u().id('local fixture'),String(-unit),0,0,1000,true];
    await run('hedge','report',fill,6,true);
    await run('hedge','attestReport',fill,1);
    await run('hedge','report',fill,6);
    check((await run('hedge','position'))[0]===String(-unit),'Hedge report mismatch');
    check((await run('amm','economicExposure'))[0]===String(49n*unit),'Gross inventory mismatch');
    await this.snapshot();
    await run('amm','pause',[],1);
    await this.revert();
    check((await run('amm','paused'))[0]===false,'Snapshot mismatch');
    return {result:'Local swap, custody, reentrancy rejection, replay rejection, hedge report and snapshot passed',slot:await this.inspect('amm',0)};
  }
}
