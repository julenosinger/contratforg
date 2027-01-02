// Private fixture runner. No network calls or private keys. Role impersonation and synthetic signers only in Forge.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {oz} from '../treasury-config.mjs';
import {migrate} from '../../contractforge-deploy/treasury-t1/migration.js';
async function reference(kind,text){
  if(!text.includes('CF-Treasury-4.'))return legacy(kind,text);
  return {...(await migrate(text,kind,5042,oz)).draft,confirmed:false};
}
import {reference as legacy} from '../../contractforge-deploy/treasury-t1/reference.js';
import {source,addr} from '../treasury-config.mjs';

const cfg=async(kind,file)=>reference(kind,fs.readFileSync(path.join(process.env.FIXTURES,file),'utf8'));
const a=await cfg('governance','A.sol'),b=await cfg('vault','B.sol');
const [s1,s2,s3]=a.signers.split('\n'),verifiers=b.verifiers.split('\n');
const roles=[s1,s2,s3,a.guardian,b.Guardian,b.Admin,b.Operator,b.Depositor,b.Settlement,...verifiers];
assert.equal(new Set(roles.map(a=>a.toLowerCase())).size,12);
assert(a.capacity==='unlimited'&&b.capacity==='unlimited'&&b.domains.length===24&&b.fastDomains.length===0);
assert(!b.Rebalancer&&Number(b.quorum)===2&&b.rolling&&a.rolling&&b.assets.every(x=>x.minimum==='0'));
assert.equal(Number(a.delay),86400);assert.equal(Number(a.ttl),604800);assert.equal(Number(b.absoluteFee),500);assert.deepEqual(b.assets.map(x=>x.fulfill),[true,false,false]);
const root=fs.mkdtempSync(path.join(os.tmpdir(),'cf-private-'));
try{
  for(const [file,c] of [['A',a],['B',b]])fs.writeFileSync(path.join(root,file+'.sol'),source({...c,confirmed:true}));
  const tests=fs.readFileSync(new URL('T1.t.sol',import.meta.url),'utf8');
  const extract=(a,b)=>tests.slice(tests.indexOf(a),tests.indexOf(b));
  const mocks=extract('interface Vm','import {ElligenttTreasury as Real')+extract('contract Shared','abstract contract Signing')+extract('address constant SVC','contract T1 is Signing');
  const script=`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {ElligenttTreasury as G,TreasuryRouteRegistry as R} from "./A.sol";
import {ElligenttTreasuryVaultV2 as V,TreasuryEvidence as E} from "./B.sol";
${mocks}
contract ArcShared is Shared {
    function transfer(address to,uint256 n) external returns(bool){
        Vm vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
        vm.deal(msg.sender,msg.sender.balance-n*1e12);
        vm.deal(to,to.balance+n*1e12);
        return true;
    }
}
contract ReferenceTest {
    Vm constant vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    address constant USD=${b.assets[0].token};
    address constant EUR=${b.assets[1].token};
    address constant BTC_ADDR=${b.assets[2].token};
    address constant MT=0x81D40F21F12A8F0E3252Bccb954D722d4c464B64;
    address constant TM=0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d;
    G g;V v;
    function run(G.Action k,address target,address dest,uint256 n,bytes memory data) internal {
        vm.prank(${s1});uint256 id=g.propose(k,target,dest,n,data);
        vm.prank(${s1});g.approve(id);
        vm.prank(${s2});g.approve(id);
        vm.expectRevert();g.execute(id);
        vm.warp(block.timestamp+86401);
        g.execute(id);
    }
    function admin(address target,bytes memory data) internal {
        if(!g.route(target,bytes4(data)))run(G.Action.Route,target,address(0),1,abi.encodePacked(bytes4(data)));
        run(G.Action.Call,target,address(0),0,data);
    }
    function setUp() public {
        vm.chainId(5042);vm.warp(5 days);
        vm.etch(USD,type(ArcShared).runtimeCode);vm.etch(EUR,type(Token).runtimeCode);vm.etch(BTC_ADDR,type(BTC).runtimeCode);
        vm.etch(MT,type(Messenger).runtimeCode);vm.etch(TM,type(Messenger).runtimeCode);vm.etch(SVC,type(MockService).runtimeCode);
        g=new G();v=new V(address(g));
        require(g.signer(${s3})&&g.threshold()==2&&g.count()==3&&g.guardian()==${a.guardian});
        require(v.evidence().count()==3&&v.evidence().threshold()==2&&v.owner()==address(g));
        ${verifiers.map(w=>'require(v.evidence().verifier('+w+'));').join('\n')}
        ${['Guardian','Admin','Operator','Depositor','Settlement'].map(k=>'require(v.roles(V.Role.'+k+','+b[k]+'));').join('\n')}
        admin(address(g.directory()),abi.encodeCall(R.bindVault,(address(v))));
        require(g.pairedVault()==address(v)&&g.directory().authorityVault()==address(v));
        admin(address(v),abi.encodeCall(V.unpause,()));
        run(G.Action.FundingRoute,address(v),address(0),1,"");
    }
    function roundTrip(address a,uint256 amount) internal {
        bool native=a==address(0);
        if(native)vm.deal(address(g),amount+99);else Token(a).mint(address(g),amount);
        run(G.Action.Recognize,a,address(0),amount+(native?99:0),abi.encode(keccak256(abi.encode(a))));
        run(G.Action.Fund,a,address(v),amount,"");
        address token=native?USD:a;
        uint256 credit=native?amount/1e12:amount;
        require(v.accounted(token)==credit&&v.getAvailableLiquidity(token)==credit);
        if(!native)require(Token(a).allowance(address(g),address(v))==0);
        admin(address(v),abi.encodeCall(V.withdraw,(token,credit)));
        require(v.accounted(token)==0&&g.unreconciled(a)==amount);
    }
    function testReferenceFunding() public {
        roundTrip(address(0),1 ether);
        require(g.recognized(address(0))==99);
        roundTrip(EUR,1e6);roundTrip(BTC_ADDR,100000);
    }
    ${extract('    function signOne','    function submit(V')}
    function policy(bytes memory callData) private {
        admin(address(v),abi.encodeCall(V.schedule,(keccak256(callData))));
        admin(address(v.evidence()),callData);
    }
    function approveDirectReceipt() private {
        // Original config has been asserted. Simulate a governed rotation on this
        // ephemeral instance only. Never sign with the owner's real wallets.
        admin(address(v),abi.encodeCall(V.setRole,(V.Role.Admin,vm.addr(0xa11ce),true)));
        policy(abi.encodeCall(E.rotate,(${verifiers[0]},vm.addr(0xb001),2)));
        policy(abi.encodeCall(E.rotate,(${verifiers[1]},vm.addr(0xb002),2)));
        E ev=v.evidence();
        bytes32 report=keccak256("local only");
        bytes memory prefix=abi.encode(keccak256("transfer"),uint256(7),keccak256("header"),report,block.timestamp+8 days);
        bytes32 d=keccak256(abi.encode(ev.separator(),address(ev),v.permissionEpoch()+1,
            E.attestCredit.selector,EUR,uint256(12),keccak256(prefix)));
        policy(abi.encodeCall(E.review,(d,report)));
        bytes memory proof=bytes.concat(prefix,signature(d));
        vm.prank(${b.Settlement});ev.attestCredit(EUR,12,proof);
    }
    function testReferencePolicies() public {
        require(v.MAX_FEE()==500&&v.turboFeeBps()==100);
        admin(address(v),abi.encodeCall(V.setTurboFeeBps,(99)));
        run(G.Action.Configure,EUR,address(0),2000e6,abi.encode(uint256(6000e6)));
        require(v.turboFeeBps()==99&&g.maximum(EUR)==2000e6);
        address rebalancer=${addr(250)};
        admin(address(v),abi.encodeCall(V.setRole,(V.Role.Rebalancer,rebalancer,true)));
        admin(address(v),abi.encodeCall(V.setDestination,(address(g),true)));
        Token(EUR).mint(address(v),12);
        bytes memory repair=abi.encodeCall(V.reconcile,(EUR,12,false));
        admin(address(v),abi.encodeCall(V.schedule,(keccak256(repair))));
        vm.warp(block.timestamp+86401);
        vm.expectRevert();vm.prank(address(g));v.reconcile(EUR,12,false);
        require(v.quarantine(EUR)==12 && v.getAvailableLiquidity(EUR)==0);
        approveDirectReceipt();
        admin(address(v),abi.encodeCall(V.schedule,(keccak256(repair))));
        admin(address(v),repair);
        require(v.quarantine(EUR)==0);
        vm.prank(rebalancer);v.rebalance(EUR,address(g),12);
        require(g.unreconciled(EUR)==12);
        address extra=address(new Token());
        bytes memory add=abi.encodeCall(V.addAsset,(extra,6,extra.codehash));
        admin(address(v),abi.encodeCall(V.schedule,(keccak256(add))));
        admin(address(v),add);
        require(v.depositLimit(extra)==0);
        admin(address(g.directory()),abi.encodeCall(R.admitDomain,(88,123456,extra,TM,MT,keccak256("local fixture"))));
    }
}`;
  fs.writeFileSync(root+'/Reference.t.sol',script);
  fs.writeFileSync(root+'/foundry.toml','[profile.default]\nsrc="."\ntest="."\noptimizer=true\noptimizer_runs=200\n');
  execFileSync('forge',['test','--offline','-vv'],{cwd:root,stdio:'inherit'});
}finally{fs.rmSync(root,{recursive:true,force:true});}
