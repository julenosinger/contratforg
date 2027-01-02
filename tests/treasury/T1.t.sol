// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {ElligenttTreasury as G,TreasuryRouteRegistry as R} from "./Governance.sol";
import {ElligenttTreasuryVaultV2 as V,TreasuryEvidence as E,Order} from "./Vault.sol";

import {FundedVault,Order as FOrder} from "./Funded.sol";

import {NativeGov} from "./NativeGov.sol";
import {NativeVault,TreasuryEvidence as NE,Order as NOrder} from "./Native.sol";
import {RollingVault as RV} from "./RV.sol";
interface Vm {
    function addr(uint256) external pure returns(address);
    function sign(uint256,bytes32) external pure returns(uint8,bytes32,bytes32);
    function prank(address) external;
    function warp(uint256) external;
    function chainId(uint256) external;
    function expectRevert() external;
    function etch(address,bytes calldata) external;
    function deal(address,uint256) external;
    function toString(uint256) external pure returns(string memory);
}
import {ElligenttTreasury as Real} from "./Real.sol";
import {Rolling} from "./Rolling.sol";
contract Shared {
    function decimals() external pure returns(uint8){return 6;}
    function balanceOf(address a) external view returns(uint256){return a.balance/1e12;}
}
contract Token {
    mapping(address=>mapping(address=>uint256)) public allowance;
    function approve(address who,uint256 n) external returns(bool){allowance[msg.sender][who]=mode==5 && n>0?n+1:n;return true;}
    mapping(address=>uint256) public balanceOf;
    uint8 public mode;
    function set(uint8 m) external {mode=m;}
    function decimals() external pure virtual returns(uint8){return 6;}
    function mint(address to,uint256 n) external {balanceOf[to]+=n;}
    function transferFrom(address from,address to,uint256 n) external returns(bool){
        if(allowance[from][msg.sender]>0)allowance[from][msg.sender]-=n;
        balanceOf[from]-=n;
        balanceOf[to]+=mode==1?n-1:n;
        if(mode==2) assembly { return(0,0) }
        if(mode==4) V(to).depositUSDC(n);
        return mode!=3;
    }
    function transfer(address to,uint256 n) external returns(bool){
        balanceOf[msg.sender]-=n;
        balanceOf[to]+=mode==1?n-1:n;
        return true;
    }
}
contract BTC is Token {function decimals() external pure override returns(uint8){return 8;}}
abstract contract Signing {
    address constant BURN=0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48;
    function order(V vault,bytes32 id,address to,uint256 n) internal view returns(Order memory o){
        o.routeVersion=1;o.finality=2000;
        o.application=keccak256("app");o.operator=address(uint160(uint256(keccak256("local test 8"))));
        o.emitter=0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d;
        o.circleNonce=id==bytes32(uint256(1))?bytes32(uint256(99)):id;
        o.id=id;o.sourceChain=1;o.sourceToken=BURN;o.sourceSender=address(0xbeef);o.sourceTx=id;
        o.asset=vault.USDC();o.beneficiary=to;o.gross=n;o.fee=n/100;o.net=n-o.fee;
        o.deadline=block.timestamp+500;o.nonce=id;o.burnAmount=n;o.epoch=vault.permissionEpoch();
    }
    function signOne(uint256 key,bytes32 digest) internal pure returns(bytes memory){
        (uint8 y,bytes32 r,bytes32 s)=Vm(address(uint160(uint256(keccak256("hevm cheat code"))))).sign(key,digest);
        return abi.encodePacked(r,s,y);
    }
    function signature(bytes32 digest) internal pure returns(bytes memory){
        Vm cheat=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
        uint256 a=0xb001;uint256 b=0xb002;
        if(cheat.addr(a)>cheat.addr(b))(a,b)=(b,a);
        return bytes.concat(signOne(0xa11ce,digest),signOne(a,digest),signOne(b,digest));
    }
    function submit(V vault,Order memory o) internal {
        vault.evidence().authorize(o,signature(vault.evidence().digest(o)));
    }
}
address constant SVC=0x431871229103b780868f8C6BB820cd16ECf942BC;
contract MockService {
    function resolveTokenAddress(bytes32 id) external pure returns(address){
        require(id==0x6ca9e29fa53becc29becaf4a90b9ca7a995ad4d2234880da13ca38c657fb241c);
        return 0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1;
    }
    address private replacement;
    function changeManager(address next) external {replacement=next;}
    function resolveTokenManager(bytes32) external view returns(address){return replacement==address(0)?address(this):replacement;}
    function deliver(address vault,bytes calldata body,bool bad) external {
        (bytes32 id,bytes32 tokenId,address token,uint256 amount)=abi.decode(body,(bytes32,bytes32,address,uint256));
        Token(token).mint(vault,amount);
        (bool ok,bytes memory r)=vault.call(abi.encodeWithSignature(
            "executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            uint32(0),abi.encodePacked(address(0xbeef)),tokenId,token,amount,uint32(2000),abi.encode(bad?bytes32(0):id)));
        require(ok && abi.decode(r,(bytes32))==keccak256("circle-cctpx-execute-success"));
    }
}
contract Messenger {
    function mark(bytes32 nonce,uint256 value) external {usedNonces[nonce]=value;}
    mapping(bytes32=>uint256) public usedNonces;
    function receiveMessage(bytes calldata m,bytes calldata att) external returns(bool){
        require(att[0]!=0);
        if(att[0]==0x04)return false;
        if(att[0]!=0x05)usedNonces[bytes32(m[12:44])]=1;
        if(att[0]==0x07 || att[0]==0x08){MockService(SVC).deliver(msg.sender,m[148:],att[0]==0x08);return true;}
        if(att[0]==0x09 || att[0]==0x0a){
            MockService(SVC).deliver(msg.sender,m[148:],false);
            if(att[0]==0x09)MockService(SVC).deliver(msg.sender,m[148:],false);
            else MockService(SVC).changeManager(address(this));
            return true;
        }
        if(att[0]==0x06){
            bytes32 id=bytes32(m[376:408]);
            (bool read,)=msg.sender.staticcall(abi.encodeCall(V.intentState,(id)));
            (bool write,)=msg.sender.call(abi.encodeCall(V.finalize,(id)));
            (bool viewBalance,)=msg.sender.staticcall(abi.encodeCall(V.getVaultBalance,(0x3600000000000000000000000000000000000000)));
            E helper=V(msg.sender).evidence();
            (bool receipt,)=address(helper).staticcall(abi.encodeCall(E.receipt,(id)));
            require(!read && !write && !viewBalance && !receipt);
        }
        Token(0x3600000000000000000000000000000000000000).mint(msg.sender,uint256(bytes32(m[216:248]))-uint256(bytes32(m[312:344]))-(att[0]==0x02?1:0)+(att[0]==0x03?1:0));
        return true;
    }
}
contract DustReceiver {
    address public owner;
    uint256 public absorbed;
    constructor(address g){owner=g;}
    function accounted(address) external view returns(uint256){return absorbed;}
    function getVaultBalance(address) external view returns(uint256){return address(this).balance/1e12;}
    function fundCapital(address,uint256 credit) external payable {
        absorbed+=credit;
        (bool reentered,)=owner.call(abi.encodeWithSignature("execute(uint256)",uint256(1)));
        require(!reentered);
        // Extra dust is invisible in the ERC-20 mirror.
        Vm(address(uint160(uint256(keccak256("hevm cheat code"))))).deal(address(this),address(this).balance+1);
    }
}
contract T1 is Signing {
    Vm constant vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    address constant USD=0x3600000000000000000000000000000000000000;
    address constant EUR=0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1;
    address constant BTC_ADDR=0x171A4217b86A807A64eB94757Db6849fb4bDbAA0;
    address constant MT=0x81D40F21F12A8F0E3252Bccb954D722d4c464B64;
    address constant TM=0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d;
    address constant TO=address(0xbeef);
    G g; V v; E ev; Token t; Flow flow;
    bytes32 constant ID=bytes32(uint256(1));
    function actor(uint256 i) public pure returns(address){if(i==5)return vm.addr(0xa11ce);return address(uint160(uint256(keccak256(abi.encodePacked("local test ",vm.toString(i))))));}
    function setUp() public {
        vm.chainId(5042);
        vm.etch(USD,type(Token).runtimeCode);vm.etch(EUR,type(Token).runtimeCode);vm.etch(BTC_ADDR,type(BTC).runtimeCode);
        vm.etch(MT,type(Messenger).runtimeCode);vm.etch(TM,type(Messenger).runtimeCode);
        vm.etch(SVC,type(MockService).runtimeCode);
        g=new G(); v=new V(address(g));ev=v.evidence(); t=Token(USD);
        vm.prank(address(g));v.unpause();
        t.mint(actor(7),200e6);
        vm.prank(actor(7));v.depositUSDC(100e6);
        flow=new Flow(v,actor(5),actor(8));
    }
    function targetContracts() public view returns(address[] memory targets){
        targets=new address[](1);targets[0]=address(flow);
    }
    function invariantSolvency() public view {
        (,uint256 free,uint256 locked,uint256 pending,)=v.getAssetData(USD);
        require(locked==flow.reserved() && pending==flow.owed());
        require(free+locked+pending==90e6 && locked+pending<=80e6);
        require(t.balanceOf(address(v))>=locked+10e6);
        require(t.balanceOf(address(v))==v.accounted(USD)+v.quarantine(USD));
    }
    function proposal(G.Action k,address a,address b,uint256 n,bytes memory data) internal returns(uint256 id){
        vm.prank(actor(1));id=g.propose(k,a,b,n,data);
    }
    function run(G.Action k,address a,address b,uint256 n,bytes memory data) internal {
        uint256 id=proposal(k,a,b,n,data);quorum(id);g.execute(id);
    }
    function recognize(address a,uint256 n) internal {
        run(G.Action.Recognize,a,address(0),n,abi.encode(ID));
    }
    function quorum(uint256 id) internal {
        vm.prank(actor(1));g.approve(id);
        vm.prank(actor(2));g.approve(id);
        vm.warp(block.timestamp+61);
    }
    // Independent-suite scenarios reconstructed from the requested behavior.
    // Each test starts with a fresh contract pair and no privileged test operator.
    function testA01InitialRoster() public view {
        require(g.signer(actor(1)) && g.signer(actor(2)) && g.signer(actor(3)));
        require(g.count()==3 && g.threshold()==2 && !g.signer(g.guardian()));
    }
    function testA02ProposalNotMember() public {
        vm.expectRevert();g.propose(G.Action.Threshold,address(0),address(0),3,"");
    }
    function testA03OneVoteIsNotQuorum() public {
        uint256 id=proposal(G.Action.Threshold,address(0),address(0),3,"");
        vm.prank(actor(1));g.approve(id);vm.warp(block.timestamp+100);
        vm.expectRevert();g.execute(id);
    }
    function testA04GuardianCannotVote() public {
        uint256 id=proposal(G.Action.Threshold,address(0),address(0),3,"");
        vm.prank(actor(4));vm.expectRevert();g.approve(id);
    }
    function testA05ExecuteOnce() public {
        uint256 id=proposal(G.Action.AddSigner,actor(22),address(0),0,"");
        quorum(id);g.execute(id);
        require(g.signer(actor(22)));
        vm.expectRevert();g.execute(id);
    }
    function testA06FreshDelayAfterRevoke() public {
        uint256 id=proposal(G.Action.AddSigner,actor(22),address(0),0,"");
        quorum(id);vm.prank(actor(2));g.revoke(id);
        vm.prank(actor(2));g.approve(id);vm.expectRevert();g.execute(id);
    }
    function testA07NoPhantomCredit() public {
        uint256 id=proposal(G.Action.Recognize,address(0),address(0),1,abi.encode(ID));
        quorum(id);vm.expectRevert();g.execute(id);
        require(!g.recognizedReference(ID));
    }
    function testA08ReplayDeposit() public {
        vm.deal(address(g),2);recognize(address(0),1);
        uint256 id=proposal(G.Action.Recognize,address(0),address(0),1,abi.encode(ID));
        quorum(id);vm.expectRevert();g.execute(id);
        require(g.recognized(address(0))==1);
    }
    function testA09NativeAtom() public {
        vm.deal(address(g),1);recognize(address(0),1);
        uint256 beforeValue=TO.balance;
        run(G.Action.Transfer,address(0),TO,1,"");
        require(TO.balance==beforeValue+1 && g.recognized(address(0))==0);
    }
    function testA10GuardianFreezeInvalidates() public {
        uint256 id=proposal(G.Action.AddSigner,actor(22),address(0),0,"");
        quorum(id);vm.prank(actor(4));g.pause();
        require(!g.pending(id));vm.expectRevert();g.execute(id);
    }
    function testA11MirrorIsNotRecoverable() public {
        t.mint(address(g),1);
        uint256 id=proposal(G.Action.Recover,USD,TO,1,"");
        quorum(id);vm.expectRevert();g.execute(id);
    }
    function testA12FixedLimitPreserved() public {
        uint256 id=proposal(G.Action.Configure,address(0),address(0),4 ether,abi.encode(5 ether));
        quorum(id);vm.expectRevert();g.execute(id);
    }
    function testA13NoUnilateralRegistryBinding() public {
        R directory=g.directory();
        vm.expectRevert();directory.bindVault(address(v));
        require(directory.authorityVault()==address(0));
    }
    function testA14NoUnpairedFunding() public {
        vm.deal(address(g),1 ether);recognize(address(0),1 ether);
        uint256 id=proposal(G.Action.Fund,address(0),address(v),1 ether,"");
        quorum(id);vm.expectRevert();g.execute(id);
    }
    function testQuorumRevokeCancelAndExpiry() public {
        uint256 id=proposal(G.Action.Threshold,address(0),address(0),3,"");
        vm.expectRevert();g.approve(id);
        vm.prank(actor(1));g.approve(id);
        vm.expectRevert();vm.prank(actor(1));g.approve(id);
        vm.expectRevert();g.execute(id);
        vm.prank(actor(2));g.approve(id);
        vm.expectRevert();g.execute(id);
        vm.prank(actor(2));g.revoke(id);
        vm.warp(block.timestamp+100);
        vm.expectRevert();g.execute(id);
        vm.prank(actor(1));g.cancel(id);
        require(!g.pending(id));
        id=proposal(G.Action.Threshold,address(0),address(0),3,"");
        quorum(id);vm.warp(block.timestamp+3600);vm.expectRevert();g.execute(id);
    }
    function testRotationAndThresholdInvalidate() public {
        uint256 stale=proposal(G.Action.Threshold,address(0),address(0),3,"");
        quorum(stale);
        uint256 id=proposal(G.Action.RemoveSigner,actor(3),address(0),0,"");
        quorum(id);g.execute(id);
        id=proposal(G.Action.AddSigner,actor(3),address(0),0,"");
        quorum(id);g.execute(id);
        vm.expectRevert();g.execute(stale);
        uint256 old=proposal(G.Action.RemoveSigner,actor(3),address(0),0,"");
        quorum(old);
        id=proposal(G.Action.Threshold,address(0),address(0),3,"");
        quorum(id);g.execute(id);
        require(g.threshold()==3 && !g.pending(old));
        vm.expectRevert();g.execute(id);
    }
    function testExternalControlAndRetry() public {
        bytes4 sel=v.setTurboFeeBps.selector;
        vm.expectRevert();proposal(G.Action.Call,address(v),address(0),0,abi.encodeWithSelector(sel,50));
        uint256 id=proposal(G.Action.Route,address(v),address(0),1,abi.encodePacked(sel));
        quorum(id);g.execute(id);
        id=proposal(G.Action.Call,address(v),address(0),0,abi.encodeWithSelector(sel,50));
        quorum(id);g.execute(id);
        require(v.turboFeeBps()==50);
        id=proposal(G.Action.Transfer,address(0),TO,1 ether,"");
        quorum(id);vm.expectRevert();g.execute(id);
        require(g.pending(id));
        vm.deal(address(g),3 ether);
        recognize(address(0),3 ether);
        vm.expectRevert();g.execute(id);
        id=proposal(G.Action.Transfer,address(0),TO,1 ether,"");
        quorum(id);g.execute(id);
        require(TO.balance==1 ether);
        id=proposal(G.Action.Transfer,address(0),TO,2 ether,"");
        quorum(id);vm.expectRevert();g.execute(id);
    }
    function testNoCodeAndRoles() public {
        vm.expectRevert();new V(TO);
        vm.etch(EUR,"");vm.expectRevert();new V(address(g));
        vm.expectRevert();v.addOperator(TO);
        vm.expectRevert();vm.prank(address(g));v.transferOwnership(TO);
        address next=address(new G());
        R registry=g.directory();vm.prank(address(g));registry.bindVault(address(v));
        vm.prank(address(g));v.transferOwnership(next);
        vm.expectRevert();v.acceptOwnership();
        vm.prank(next);v.acceptOwnership();require(v.owner()==next);
        vm.prank(next);vm.expectRevert();v.setTurboFeeBps(501);
        vm.prank(actor(6));v.pause();
        vm.expectRevert();vm.prank(next);v.withdrawUSDC(1);
        vm.expectRevert();vm.prank(actor(6));v.unpause();
    }
    function auth(bytes32 id,uint256 n) internal {
        submit(v,order(v,id,TO,n));
    }
    function lock(bytes32 id,uint256 n) internal {
        vm.prank(actor(8));v.lockLiquidity(USD,n,id);
    }
    function pay(bytes32 id,uint256 n) internal {
        vm.prank(actor(8));v.fulfillAndPayWithFee(USD,n,n/100,id,TO);
    }
    function testGuardianAndEpoch() public {
        uint256 stale=proposal(G.Action.Transfer,address(0),TO,1,"");
        quorum(stale);vm.prank(actor(4));g.pause();
        require(!g.pending(stale));
        uint256 change=proposal(G.Action.Guardian,TO,address(0),0,"");
        vm.expectRevert();vm.prank(actor(4));g.cancel(change);
        quorum(change);g.execute(change);
        uint256 id=proposal(G.Action.Resume,address(0),address(0),0,"");
        quorum(id);g.execute(id);require(!g.paused());
    }
    function testDailyLimitAndAtomicFailure() public {
        vm.deal(address(g),4 ether);recognize(address(0),4 ether);
        for(uint256 j=0;j<3;j++){
            uint256 id=proposal(G.Action.Transfer,address(0),TO,1 ether,"");
            quorum(id);
            if(j==2)vm.expectRevert();
            g.execute(id);
        }
        require(TO.balance==2 ether);
        vm.prank(address(g));vm.expectRevert();v.addOperator(actor(5));
        vm.prank(address(g));vm.expectRevert();v.transferOwnership(actor(8));
        auth(ID,1e6);lock(ID,1e6);
        t.set(1);vm.expectRevert();pay(ID,1e6);
        require(v.intent(ID).locked && t.balanceOf(TO)==0);
        t.set(0);pay(ID,1e6);
    }
    function testCommitments() public {
        auth(ID,50e6);lock(ID,50e6);
        vm.expectRevert();lock(ID,50e6);
        Order memory other=order(v,bytes32(uint256(2)),TO,40e6);
        bytes memory invalid=signature(ev.digest(other));
        vm.expectRevert();ev.authorize(other,invalid);
        vm.expectRevert();lock(bytes32(uint256(2)),40e6);
        vm.expectRevert();vm.prank(address(g));v.withdrawUSDC(41e6);
        vm.expectRevert();vm.prank(actor(5));v.unlockLiquidity(EUR,50e6,ID);
        vm.expectRevert();vm.prank(actor(8));v.fulfillAndPayWithFee(USD,50e6,500000,ID,address(this));
        vm.expectRevert();pay(ID,49e6);
        vm.warp(block.timestamp+501);
        vm.expectRevert();pay(ID,50e6);
        v.unlockLiquidity(USD,50e6,ID);
        require(uint8(v.intentState(ID))==4);
        Order memory o=order(v,ID,TO,50e6);
        bytes memory sig=signature(v.evidence().digest(o));
        vm.expectRevert();ev.authorize(o,sig);
    }
    function word(address a) internal pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function message(bytes32 id,uint256 n) internal view returns(bytes memory){
        bytes memory header=abi.encodePacked(uint32(1),uint32(0),uint32(26),bytes32(uint256(99)),word(TM),word(TM),word(address(v)),uint32(2000),uint32(2000));
        bytes memory burn=abi.encodePacked(uint32(1),word(BURN),word(address(v)),n,word(TO));
        return bytes.concat(header,burn,abi.encode(uint256(0),uint256(0),uint256(0),id));
    }
    function settle(bytes32 id,bytes memory m,bytes memory att) internal {
        vm.prank(actor(9));v.receiveCctp(id,m,att);
    }
    function testFixedCancellationAndLateReceipt() public {
        auth(ID,20e6);lock(ID,20e6);
        vm.prank(actor(5));v.unlockLiquidity(USD,20e6,ID);
        vm.prank(actor(5));ev.bindMessage(ID,bytes32(uint256(99)));
        bytes memory m=message(ID,20e6);
        settle(ID,m,hex"01");
        require(v.getAvailableLiquidity(USD)==90e6 && v.escrowed(USD)==20e6);
        vm.expectRevert();pay(ID,20e6);
        v.claimCancelled(ID,20e6);
        require(t.balanceOf(TO)==20e6 && v.books(USD).earned==0);
        vm.expectRevert();settle(ID,m,hex"01");
    }
    function testCctpAndAccounting() public {
        vm.expectRevert();pay(ID,20e6);
        auth(ID,20e6);lock(ID,20e6);pay(ID,20e6);
        vm.expectRevert();pay(ID,20e6);
        require(t.balanceOf(TO)==19800000 && v.getAvailableLiquidity(USD)==70e6);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(USD,20e6,ID);
        vm.prank(actor(5));ev.bindMessage(ID,bytes32(uint256(99)));
        bytes memory m=message(ID,20e6);
        for(uint256 j=0;j<8;j++){
            uint256[8] memory offsets=[uint256(4),8,44,76,108,152,184,376];
            m[offsets[j]]=0xff;
            vm.expectRevert();settle(ID,m,hex"01");
            m=message(ID,20e6);
        }
        vm.expectRevert();settle(ID,m,hex"02");
        vm.expectRevert();settle(ID,m,hex"00");
        settle(ID,m,hex"01");
        vm.expectRevert();settle(ID,m,hex"01");
        (uint256 total,uint256 available,uint256 locked,uint256 pending,uint256 fees)=v.getAssetData(USD);
        require(total==100e6 && available==90e6 && locked==0 && pending==0 && fees==200000);
        bytes32 next=bytes32(uint256(2));auth(next,10e6);lock(next,10e6);pay(next,10e6);
        bytes memory reused=message(next,10e6);vm.expectRevert();settle(next,reused,hex"01");
    }
    function testTokenBehaviorAndFees() public {
        for(uint8 m=1;m<=4;m++){
            t.set(m);
            if(m!=2)vm.expectRevert();
            vm.prank(actor(7));v.depositUSDC(1e6);
        }
        t.set(0);
        bytes32 k=keccak256("Invoices");
        t.mint(address(this),1e6);
        vm.prank(actor(5));bytes32 key=ev.bill(USD,k,ID,ID,address(this),10e6);
        v.collectFee(USD,k,key,200000);
        vm.expectRevert();v.collectFee(USD,k,key,1);
        require(ev.earnedByModule(USD,k)==200000 && v.getAvailableLiquidity(USD)==91e6);
        vm.prank(actor(10));v.rebalance(USD,actor(11),20e6);
        vm.expectRevert();vm.prank(actor(10));v.rebalance(USD,TO,1);
    }
    function testDigestReplayEpochAndDestination() public {
        Order memory o=order(v,ID,TO,1e6);
        bytes memory sig=signature(v.evidence().digest(o));
        o.sourceTx=bytes32(uint256(21));
        vm.expectRevert();ev.authorize(o,sig);
        o.sourceTx=ID;
        V different=new V(address(g));
        vm.prank(address(g));different.unpause(); E otherModule=different.evidence();
        vm.expectRevert();otherModule.authorize(o,sig);
        o.net+=1;vm.expectRevert();ev.authorize(o,sig);
        o.net-=1;
        ev.authorize(o,sig);
        o.id=bytes32(uint256(2));o.nonce=o.id;
        sig=signature(v.evidence().digest(o));
        vm.expectRevert();ev.authorize(o,sig);
        o.sourceTx=o.id;o.nonce=ID;
        sig=signature(v.evidence().digest(o));
        vm.expectRevert();ev.authorize(o,sig);
        o.nonce=o.id;
        sig=signature(v.evidence().digest(o));
        vm.prank(address(g));v.removeOperator(actor(8));
        vm.prank(address(g));v.addOperator(actor(8));
        vm.expectRevert();ev.authorize(o,sig);
    }

    // No broadcast. The synthetic proof includes a canonical destination event,
    // a finalized block and a report committing to independent receipt inspection.
    function _certificate(bytes memory m,bytes32 eventTx,uint256 lifetime) internal returns(bytes memory){
        R directory=g.directory();
        vm.prank(address(ev));
        (,bytes32 pin)=directory.historical(ID,m,address(v));
        bytes memory prefix=abi.encode(eventTx,uint256(3),keccak256("block"),ID,block.timestamp+lifetime);
        bytes32 d=keccak256(abi.encode(ev.separator(),address(ev),v.permissionEpoch()+1,ev.order(ID),keccak256(m),pin,keccak256(prefix)));
        delayed(abi.encodeCall(E.review,(d,ID)));
        vm.prank(address(g));ev.review(d,ID);
        return bytes.concat(prefix,signature(d));
    }
    function _receipt(bytes memory m,bytes memory cert) internal {
        vm.prank(actor(9));ev.recoverMint(ID,m,cert);
    }

    function testReceiptAfterPermissionChangeAndExactOrderReadback() public {
        Order memory original=order(v,ID,TO,10e6);
        original.maxFee=1000;
        bytes memory m=prep(0,0);
        require(keccak256(abi.encode(original))==keccak256(abi.encode(ev.order(ID))));
        Messenger(MT).mark(bytes32(uint256(99)),1);
        t.mint(address(v),10e6);
        bytes memory cert=_certificate(m,ID,8 days);
        vm.prank(address(g));v.removeOperator(actor(8));
        vm.expectRevert();_receipt(m,cert);
        require(!ev.usedNonce(bytes32(uint256(99))) && v.books(USD).pending==10e6);
        bytes memory fresh=_certificate(m,ID,8 days);
        _receipt(m,fresh);
        require(v.intentState(ID)==V.State.Settled);
    }
    function testPaidExternalReceiptAndDuplicate() public {
        bytes memory m=prep(0,0);
        bytes memory cert=_certificate(m,ID,2 days);
        vm.expectRevert();_receipt(m,cert);
        Messenger(MT).mark(bytes32(uint256(99)),1);
        vm.expectRevert();_receipt(m,cert);
        t.mint(address(v),10e6);
        vm.expectRevert();ev.recoverMint(ID,m,cert);
        vm.expectRevert();v.bookMint(ID,10e6,ID);
        bytes memory forged=bytes.concat(cert);
        forged[64]^=0x01;
        vm.expectRevert();_receipt(m,forged);
        _receipt(m,cert);
        require(v.intentState(ID)==V.State.Settled && v.books(USD).pending==0 && v.books(USD).earned==100000);
        vm.expectRevert();_receipt(m,cert);
        vm.expectRevert();settle(ID,m,hex"01");
    }
    function testStaleAndIsolatedReceipt() public {
        bytes memory m=prep(0,0);
        Messenger(MT).mark(bytes32(uint256(99)),1);
        t.mint(address(v),10e6);
        bytes memory cert=_certificate(m,ID,86400);
        vm.expectRevert();_receipt(m,cert);
        cert=_certificate(m,ID,10 days);
        vm.prank(actor(6));v.setStop(8,true);
        vm.expectRevert();_receipt(m,cert);
        vm.prank(address(g));v.setStop(8,false);
        vm.expectRevert();_receipt(m,cert);
        cert=_certificate(m,ID,10 days);
        vm.prank(actor(6));ev.configureRoute(0,USD,1,0,3,false);
        vm.expectRevert();_receipt(m,cert);
        require(v.books(USD).pending==10e6 && !ev.usedNonce(bytes32(uint256(99))));
    }
    function testExternalPartialPreservesCommitted() public {
        auth(bytes32(uint256(2)),25e6);lock(bytes32(uint256(2)),25e6);
        bytes memory m=prep(0,500);
        Messenger(MT).mark(bytes32(uint256(99)),1);
        bytes memory cert=_certificate(m,ID,3 days);
        t.mint(address(v),10e6-501);
        vm.expectRevert();_receipt(m,cert);
        t.mint(address(v),1);
        _receipt(m,cert);
        require(v.escrowed(USD)==10e6-500 && v.books(USD).locked==25e6);
        t.mint(actor(9),500);
        vm.prank(actor(9));v.settleLiquidity(USD,500,ID);
        require(v.books(USD).locked==25e6 && v.intentState(ID)==V.State.Settled);
    }
    function testStandardMintRejectsHistoricalReplay() public {
        bytes memory m=prep(0,0);
        settle(ID,m,hex"01");
        t.mint(address(v),10e6);
        bytes memory cert=_certificate(m,ID,3 days);
        vm.expectRevert();_receipt(m,cert);
    }
    function testHistoricalManagerChange() public {_expanded(2);}
    function prep(uint256 extra,uint256 fee) internal returns(bytes memory m){
        Order memory o=order(v,ID,TO,10e6);
        o.burnAmount+=extra;o.maxFee=1000;
        submit(v,o);lock(ID,10e6);pay(ID,10e6);
        vm.prank(actor(5));ev.bindMessage(ID,bytes32(uint256(99)));
        m=message(ID,o.burnAmount);
        assembly { mstore(add(m,312),1000) mstore(add(m,344),fee) }
    }
    function testStopDomainsHoldAndRelease() public {
        bytes memory m=prep(0,0);
        vm.prank(actor(6));v.pause();
        require(v.stops()==63);
        vm.expectRevert();vm.prank(actor(7));v.depositUSDC(1);
        vm.prank(actor(6));v.setStop(6,true);
        vm.prank(actor(6));v.setStop(7,true);
        vm.expectRevert();settle(ID,m,hex"01");
        vm.expectRevert();vm.prank(actor(6));v.setStop(7,false);
        vm.prank(address(g));v.setStop(7,false);
        settle(ID,m,hex"01");
        require(v.progress(ID).status==V.Resolution.Funded && v.escrowed(USD)==10e6);
        require(v.getAvailableLiquidity(USD)==80e6);
        vm.expectRevert();v.finalize(ID);
        vm.prank(address(g));v.setStop(6,false);
        v.finalize(ID);
        require(v.paused() && v.getAvailableLiquidity(USD)==90e6);
        vm.expectRevert();v.finalize(ID);
        vm.prank(address(g));v.unpause();require(!v.paused());
    }
    function testPartialRequiresFundedRecovery() public {
        bytes memory m=prep(0,750);
        vm.prank(address(g));ev.setRoute(0,false);
        Order memory o=order(v,bytes32(uint256(2)),TO,1e6);
        bytes memory sig=signature(v.evidence().digest(o));
        vm.expectRevert();ev.authorize(o,sig);
        vm.prank(actor(6));v.pause();
        settle(ID,m,hex"01");
        require(v.progress(ID).status==V.Resolution.Partial && v.escrowed(USD)==10e6-750);
        require(v.getAvailableLiquidity(USD)==80e6);
        vm.expectRevert();v.finalize(ID);
        t.mint(actor(9),1000);
        vm.prank(actor(6));v.setStop(8,true);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(USD,750,ID);
        vm.prank(address(g));v.setStop(8,false);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(USD,751,ID);
        vm.prank(actor(9));v.settleLiquidity(USD,750,ID);
        require(v.progress(ID).status==V.Resolution.Finalized && v.getAvailableLiquidity(USD)==90e6);
    }
    function testExcessAndMaliciousDependencies() public {
        bytes memory m=prep(800,100);
        for(uint8 j=2;j<=5;j++){
            vm.expectRevert();settle(ID,m,abi.encodePacked(j));
            require(!ev.usedNonce(bytes32(uint256(99))) && v.progress(ID).received==0);
        }
        bytes memory code=MT.code;
        vm.etch(MT,type(Token).runtimeCode);
        vm.expectRevert();settle(ID,m,hex"01");
        vm.etch(MT,code);
        settle(ID,m,hex"06");
        require(v.getAvailableLiquidity(USD)==90e6 && v.surplus(USD)==700);
        require(v.progress(ID).excess==700);
    }
    function testFuzzAuthenticatedEnvelopeMutation(uint16 seed,uint8 delta) public {
        bytes memory m=prep(500,500);
        uint256 index=uint256(seed)%m.length;
        if(index>=312 && index<376)index=108;
        m[index]^=bytes1(delta|1);
        vm.expectRevert();settle(ID,m,hex"01");
        require(!ev.usedNonce(bytes32(uint256(99))) && v.progress(ID).received==0);
    }
    function testAllMessageFieldsAndExpiry() public {
        bytes memory m=prep(500,500);
        uint256[18] memory offsets=[uint256(0),4,8,12,44,76,108,140,144,148,152,184,216,248,280,312,344,376];
        for(uint256 j=0;j<offsets.length;j++){
            uint256 index=offsets[j];
            if(index==344)continue;
            m[index]^=0xff;
            vm.expectRevert();settle(ID,m,hex"01");
            m[index]^=0xff;
        }
        assembly {mstore(add(m,376),number())}
        vm.expectRevert();settle(ID,m,hex"01");
        assembly {mstore(add(m,376),add(number(),100))}
        settle(ID,m,hex"01");
    }
    function testPublicBaseMessageRejected() public {
        // Arc 38647567, tx 0x3aa6048ac448a369af7ce12c7f2548c185f14eeeea7c24c80dfce6b0063eed56
        bytes memory sample=hex"00000001000000060000001ad5fe6b3f7875d9e052bc2714ac41e9e863c546de9a638c6eb53dba9774cb9e1d00000000000000000000000028b5a0e9c621a5badaa536219b3a228c8168cf5d00000000000000000000000028b5a0e9c621a5badaa536219b3a228c8168cf5d0000000000000000000000000000000000000000000000000000000000000000000003e8000003e800000001000000000000000000000000833589fcd6edb6e08f4c7c32d4f71b54bda02913000000000000000000000000b24c02148f36c138c1f82b5cf05ec4f67e88a77c00000000000000000000000000000000000000000000000000000000ee6b2800000000000000000000000000b3fa262d0fb521cc93be83d87b322b8a23daf3f00000000000000000000000000000000000000000000000000000000000023730000000000000000000000000000000000000000000000000000000000001fbd00000000000000000000000000000000000000000000000000000000002505a02";
        require(sample.length==376);
        prep(0,0);
        vm.expectRevert();settle(ID,sample,hex"01");
    }
    function testTimelockRiskCloseAndGlobal() public {
        uint256[10] memory x=[uint256(10e6),26e6,5e6,80e6,70e6,50e6,100e6,30e6,40e6,200e6];
        vm.expectRevert();v.schedule(ID);
        vm.prank(address(g));v.schedule(keccak256(abi.encodeCall(E.updateRisk,(USD,x))));
        vm.expectRevert();vm.prank(address(g));ev.updateRisk(USD,x);
        vm.warp(block.timestamp+86401);
        vm.prank(address(g));ev.updateRisk(USD,x);
        require(v.policyVersion()==2 && v.depositLimit(USD)==30e6);
        vm.expectRevert();vm.prank(actor(7));v.depositUSDC(31e6);
        vm.prank(address(g));v.schedule(keccak256(abi.encodeCall(V.updateGlobal,(300,3600))));
        vm.warp(block.timestamp+86401);vm.prank(address(g));v.updateGlobal(300,3600);
        require(v.feeLimit()==300 && v.lifetime()==3600);
        auth(ID,20e6);lock(ID,20e6);
        vm.expectRevert();vm.prank(actor(6));v.reduceExposure(USD,19e6);
        vm.prank(actor(6));v.reduceExposure(USD,20e6);
        vm.prank(address(g));v.schedule(keccak256(abi.encodeCall(V.closeAsset,(USD))));
        vm.warp(block.timestamp+86401);
        vm.expectRevert();vm.prank(address(g));v.closeAsset(USD);
        v.unlockLiquidity(USD,20e6,ID);
        vm.prank(address(g));v.closeAsset(USD);
        require(v.closed(USD) && v.getAvailableLiquidity(USD)==100e6);
        vm.expectRevert();vm.prank(actor(7));v.depositUSDC(1);
    }
    function testFeeLifecycle() public {
        bytes32 k=keccak256("Payment Links");
        vm.prank(actor(5));bytes32 key=ev.bill(USD,k,ID,ID,address(this),10e6);
        vm.expectRevert();vm.prank(actor(5));ev.bill(USD,k,ID,ID,address(this),10e6);
        t.mint(address(this),200000);
        vm.expectRevert();vm.prank(actor(7));v.collectFee(USD,k,key,1);
        v.collectFee(USD,k,key,100000);
        require(ev.receipt(key).due==200000 && ev.receipt(key).received==100000);
        vm.prank(address(g));v.disburse(key,40000,true);
        vm.prank(address(g));v.disburse(key,60000,false);
        vm.expectRevert();vm.prank(address(g));v.disburse(key,1,false);
        require(ev.refundedRevenue(USD)==40000 && ev.withdrawnRevenue(USD)==60000 && v.getAvailableLiquidity(USD)==90e6);
    }
    function testDeficitAndDonation() public {
        t.mint(address(v),10e6);
        require(v.getAvailableLiquidity(USD)==90e6);
        vm.prank(address(v));t.transfer(TO,11e6);
        require(v.getAvailableLiquidity(USD)==0);
        vm.expectRevert();vm.prank(address(g));v.withdrawUSDC(1);
    }
    function testCodePinValueAndSelector() public {
        uint256 id=proposal(G.Action.Route,address(v),address(0),1,abi.encodePacked(v.pause.selector));
        quorum(id);g.execute(id);
        vm.expectRevert();proposal(G.Action.Call,address(v),address(0),1,abi.encodeCall(V.pause,()));
        vm.expectRevert();proposal(G.Action.Call,address(v),address(0),0,abi.encodePacked(v.pause.selector,uint8(1)));
        id=proposal(G.Action.Call,address(v),address(0),0,abi.encodeCall(V.pause,()));
        quorum(id);vm.etch(address(v),type(Token).runtimeCode);
        vm.expectRevert();g.execute(id);
    }
    function testCorrectionRetiresNonceAndRequiresDelay() public {
        Order memory o=order(v,ID,TO,10e6);o.circleNonce=ID;
        submit(v,o);lock(ID,10e6);pay(ID,10e6);
        bytes32 next=bytes32(uint256(99));
        vm.prank(actor(5));ev.bindMessage(ID,ID);
        vm.prank(address(g));v.schedule(keccak256(abi.encodeCall(E.correctBinding,(ID,ID,next))));
        vm.expectRevert();vm.prank(address(g));ev.correctBinding(ID,ID,next);
        vm.warp(block.timestamp+86401);
        vm.prank(address(g));ev.correctBinding(ID,ID,next);
        require(v.evidence().assigned(ID)==ID && v.evidence().expected(ID)==next);
        settle(ID,message(ID,10e6),hex"01");
    }
    function testStaleAndFakeAdministrativeSuccess() public {
        uint256 id=proposal(G.Action.Route,address(v),address(0),1,abi.encodePacked(v.unpause.selector));
        quorum(id);g.execute(id);
        id=proposal(G.Action.Call,address(v),address(0),0,abi.encodeCall(V.unpause,()));
        quorum(id);vm.prank(actor(6));v.pause();
        vm.expectRevert();g.execute(id);
        EmptyTarget f=new EmptyTarget();
        id=proposal(G.Action.Route,address(f),address(0),1,abi.encodePacked(v.unpause.selector));
        quorum(id);g.execute(id);
        id=proposal(G.Action.Call,address(f),address(0),0,abi.encodeCall(V.unpause,()));
        quorum(id);vm.expectRevert();g.execute(id);
        address proxy=address(0xfeed);
        vm.etch(proxy,hex"60006000f4");
        id=proposal(G.Action.Route,proxy,address(0),1,abi.encodePacked(v.pause.selector));
        quorum(id);vm.expectRevert();g.execute(id);
    }
    function testAllConfiguredDomainsOutOfOrder() public {
        uint32[6] memory domains=[uint32(0),1,2,3,6,7];
        for(uint256 i=0;i<6;++i){
            bytes32 id=bytes32(i+1);
            Order memory o=order(v,id,TO,5e6);
            o.source=domains[i];o.circleNonce=id;
            (o.sourceChain,o.sourceToken,,)=v.evidence().routes(o.source);
            submit(v,o);lock(id,5e6);
        }
        for(uint256 i=6;i>0;--i){
            bytes32 id=bytes32(i);
            pay(id,5e6);
            vm.prank(actor(5));ev.bindMessage(id,id);
        }
        for(uint256 i=0;i<6;++i){
            bytes32 id=bytes32(i+1);
            Order memory o=v.evidence().order(id);
            bytes memory m=message(id,5e6);
            uint32 domain=o.source;
            address token=o.sourceToken;
            assembly {
                mstore(add(m,36),or(shl(224,domain),shl(192,26)))
                mstore(add(m,44),id)
                mstore(add(m,184),token)
            }
            settle(id,m,hex"01");
            require(v.outstanding(USD)==5-i);
        }
        require(v.getAvailableLiquidity(USD)==90e6);
    }
    function delayed(bytes memory data) internal {
        vm.prank(address(g));v.schedule(keccak256(data));
        vm.warp(block.timestamp+86401);
    }
    function testRestoreWithoutMintAndLateCircle() external {
        bytes memory m=prep(0,0);
        vm.prank(actor(6));v.pause();
        bytes memory data=abi.encodeCall(E.approveRecovery,(ID,TO,10e6,ID));
        vm.expectRevert();vm.prank(address(g));ev.approveRecovery(ID,TO,10e6,ID);
        delayed(data);
        vm.prank(address(g));ev.approveRecovery(ID,TO,10e6,ID);
        vm.expectRevert();vm.prank(TO);v.restore(ID,10e6,ID);
        t.mint(TO,10e6);
        vm.expectRevert();vm.prank(TO);v.restore(ID,9e6,ID);
        t.set(1);
        vm.expectRevert();vm.prank(TO);v.restore(ID,10e6,ID);
        t.set(0);
        vm.prank(TO);v.restore(ID,10e6,ID);
        require(v.intentState(ID)==V.State.Settled && v.getAvailableLiquidity(USD)==90e6);
        vm.expectRevert();vm.prank(TO);v.restore(ID,10e6,ID);
        settle(ID,m,hex"01");
        require(v.surplus(USD)==10e6 && v.getAvailableLiquidity(USD)==90e6);
        require(v.books(USD).earned==100000 && v.books(USD).reimbursed==10e6);
        vm.expectRevert();settle(ID,m,hex"01");
        delayed(abi.encodeCall(V.reconcile,(USD,10e6,true)));
        vm.expectRevert();vm.prank(address(g));v.reconcile(USD,10e6,true);
        vm.prank(address(g));v.unpause();
        vm.prank(address(g));v.reconcile(USD,10e6,true);
        require(v.surplus(USD)==0 && v.getAvailableLiquidity(USD)==100e6);
    }
    function testIncidentPersistsAndGuardianRevocationCannotBeVetoed() external {
        vm.prank(actor(6));v.respond(7,true,ID);
        vm.prank(actor(6));v.respond(2,true,ID);
        vm.prank(actor(6));v.pause();
        vm.prank(address(g));v.unpause();
        require(v.stops()==132);
        vm.prank(address(g));v.setStop(2,false);
        require(v.stops()==128);
        run(G.Action.Route,address(v),address(0),1,abi.encodePacked(v.setRole.selector));
        vm.prank(actor(4));g.pause();
        uint256 id=proposal(G.Action.Call,address(v),address(0),0,abi.encodeCall(V.setRole,(V.Role.Guardian,actor(6),false)));
        quorum(id);
        vm.prank(actor(6));v.pause();
        g.execute(id);
        vm.expectRevert();vm.prank(actor(6));v.pause();
        require(v.stops()==191 && g.paused());
    }
    // Destination coordinates must not change with accounting purpose.
    function _permit(address asset,uint256 amount,bytes32 txRef) internal returns(bytes memory proof) {
        bytes memory prefix=abi.encode(txRef,uint256(3),keccak256("block"),ID,block.timestamp+5 days);
        bytes32 subject=keccak256(abi.encode(ev.separator(),address(ev),v.permissionEpoch()+1,
            E.attestCredit.selector,asset,amount,keccak256(prefix)));
        delayed(abi.encodeCall(E.review,(subject,ID)));
        vm.prank(address(g));ev.review(subject,ID);
        proof=bytes.concat(prefix,signature(subject));
    }
    function _certify(address asset,uint256 n,bytes32 txRef) internal {
        bytes memory proof=_permit(asset,n,txRef);
        vm.prank(actor(9));ev.attestCredit(asset,n,proof);
    }
    function testCommonRecognitionCannotFrontRunHistoricalCredit() public {
        bytes memory m=prep(0,0);
        Messenger(MT).mark(bytes32(uint256(99)),1);
        t.mint(address(v),10e6);
        bytes memory cert=_certificate(m,ID,6 days);
        delayed(abi.encodeCall(V.reconcile,(USD,10e6,false)));
        vm.prank(address(g));vm.expectRevert();v.reconcile(USD,10e6,false);
        require(v.quarantine(USD)==10e6 && v.books(USD).pending==10e6);
        _receipt(m,cert);
        require(v.quarantine(USD)==0 && v.books(USD).pending==0);
        // Even an unrelated top-up and a second approved classification cannot
        // create capital using the same destination tx/log.
        t.mint(address(v),10e6);
        _certify(USD,10e6,ID);
        delayed(abi.encodeCall(V.reconcile,(USD,10e6,false)));
        vm.prank(address(g));vm.expectRevert();v.reconcile(USD,10e6,false);
        require(v.quarantine(USD)==10e6 && v.books(USD).earned==100000);
    }
    function testConflictingReceiptCannotClearDebt() public {
        bytes memory m=prep(0,0);
        Messenger(MT).mark(bytes32(uint256(99)),1);
        t.mint(address(v),10e6);
        _certify(USD,10e6,ID);
        delayed(abi.encodeCall(V.reconcile,(USD,10e6,false)));
        vm.prank(address(g));v.reconcile(USD,10e6,false);
        t.mint(address(v),10e6);
        bytes memory cert=_certificate(m,ID,4 days);
        vm.expectRevert();_receipt(m,cert);
        require(v.quarantine(USD)==10e6 && v.books(USD).pending==10e6 && v.books(USD).earned==0);
        require(!ev.usedNonce(bytes32(uint256(99))));
    }
    function testCreditAuthorizationSeparation() public {
        t.mint(address(v),500);
        bytes memory proof=_permit(USD,200,ID);
        vm.expectRevert();ev.attestCredit(USD,200,proof);
        vm.expectRevert();vm.prank(actor(9));ev.attestCredit(USD,201,proof);
        vm.expectRevert();vm.prank(actor(9));ev.attestCredit(EUR,200,proof);
        proof[0]^=0x01;
        vm.expectRevert();vm.prank(actor(9));ev.attestCredit(USD,200,proof);
        proof[0]^=0x01;
        vm.prank(actor(9));ev.attestCredit(USD,200,proof);
        vm.expectRevert();vm.prank(actor(9));ev.attestCredit(USD,200,proof);
        vm.expectRevert();ev.takeCredit(USD,200);
        vm.prank(address(g));v.removeOperator(actor(8));
        delayed(abi.encodeCall(V.reconcile,(USD,200,false)));
        vm.prank(address(g));vm.expectRevert();v.reconcile(USD,200,false);
        require(v.quarantine(USD)==500 && v.getAvailableLiquidity(USD)==90e6);
    }
    function testExpiredOrInsufficientCreditIsAtomic() public {
        bytes memory proof=_permit(USD,200,ID);
        t.mint(address(v),199);
        vm.prank(actor(9));vm.expectRevert();ev.attestCredit(USD,200,proof);
        t.mint(address(v),1);
        vm.prank(actor(9));ev.attestCredit(USD,200,proof);
        delayed(abi.encodeCall(V.reconcile,(USD,200,false)));
        vm.prank(address(v));t.transfer(address(123),1);
        vm.prank(address(g));vm.expectRevert();v.reconcile(USD,200,false);
        t.mint(address(v),1);
        vm.warp(block.timestamp+4 days);
        vm.prank(address(g));vm.expectRevert();v.reconcile(USD,200,false);
        _certify(USD,200,ID);
        delayed(abi.encodeCall(V.reconcile,(USD,200,false)));
        vm.prank(address(g));v.reconcile(USD,200,false);
        require(v.quarantine(USD)==0 && v.books(USD).earned==0);
    }
    function testDirectDonationAndGovernedReconciliation() external {
        t.mint(address(v),200);
        require(v.getAvailableLiquidity(USD)==90e6);
        _certify(USD,200,ID);
        delayed(abi.encodeCall(V.reconcile,(USD,201,false)));
        vm.prank(address(g));vm.expectRevert();v.reconcile(USD,201,false);
        delayed(abi.encodeCall(V.reconcile,(USD,200,false)));
        vm.prank(address(g));v.reconcile(USD,200,false);
        require(v.getAvailableLiquidity(USD)==90e6+200 && v.books(USD).earned==0);
        vm.expectRevert();vm.prank(address(g));v.reconcile(USD,200,false);
    }
    function testVerifierQuorumRotationAndPaidRecovery() external {
        Order memory o=order(v,ID,TO,10e6);
        bytes32 d=ev.digest(o);
        bytes memory single=signOne(0xa11ce,d);
        bytes memory one=signOne(0xb001,d);
        vm.expectRevert();ev.authorize(o,single);
        vm.expectRevert();ev.authorize(o,bytes.concat(single,one,one));
        bytes memory m=prep(0,0);
        address old=vm.addr(0xb001);
        delayed(abi.encodeCall(E.rotate,(old,TO,2)));
        bytes32 other=bytes32(uint256(2));
        auth(other,1e6);lock(other,1e6);
        vm.prank(address(g));ev.rotate(old,TO,2);
        vm.expectRevert();pay(other,1e6);
        v.unlockLiquidity(USD,1e6,other);
        o=order(v,bytes32(uint256(3)),TO,1e6);
        bytes memory sig=signature(ev.digest(o));
        vm.expectRevert();ev.authorize(o,sig);
        settle(ID,m,hex"01");
        require(v.intentState(ID)==V.State.Settled);
    }
    function testGovernedScopeAndOperatorRevocation() external {
        bytes32 app=keccak256("app");
        bytes memory data=abi.encodeCall(E.setScope,(USD,0,app,1e6));
        run(G.Action.Route,address(v),address(0),1,abi.encodePacked(v.schedule.selector));
        run(G.Action.Route,address(ev),address(0),1,abi.encodePacked(ev.setScope.selector));
        run(G.Action.Call,address(v),address(0),0,abi.encodeCall(V.schedule,(keccak256(data))));
        vm.warp(block.timestamp+86401);
        run(G.Action.Call,address(ev),address(0),0,data);
        auth(ID,1e6);lock(ID,1e6);
        Order memory o=order(v,bytes32(uint256(2)),TO,1e6);
        bytes memory sig=signature(ev.digest(o));
        vm.expectRevert();ev.authorize(o,sig);
        vm.prank(address(g));v.removeOperator(actor(8));
        vm.prank(address(g));v.addOperator(actor(8));
        vm.expectRevert();pay(ID,1e6);
        v.unlockLiquidity(USD,1e6,ID);
        auth(o.id,1e6);
    }
    function testAssetsLimitsHistoryAndUnknownRecovery() external {
        Token token=new Token();
        address a=address(token);
        token.mint(address(g),100);
        run(G.Action.Recover,a,TO,1,"");
        require(token.balanceOf(TO)==1);
        run(G.Action.Register,a,address(0),10,abi.encode(uint8(6),15,20,30));
        recognize(a,99);
        run(G.Action.Transfer,a,TO,10,"");
        run(G.Action.Configure,a,address(0),9,abi.encode(16));
        run(G.Action.Ceilings,a,address(0),10,abi.encode(20));
        run(G.Action.Activate,a,address(0),0,"");
        uint256 id=proposal(G.Action.Recover,a,TO,2,"");
        quorum(id);vm.expectRevert();g.execute(id);
        run(G.Action.Activate,a,address(0),1,"");
        id=proposal(G.Action.Transfer,a,TO,7,"");
        quorum(id);vm.expectRevert();g.execute(id);
        require(g.spent(a,block.timestamp/1 days)==10 && g.recognized(a)==89);
        id=proposal(G.Action.Ceilings,a,address(0),21,abi.encode(25));
        quorum(id);vm.expectRevert();g.execute(id);
        vm.prank(actor(4));g.restrict(a,1,1,block.timestamp+500,ID);
        vm.expectRevert();vm.prank(actor(4));g.restrict(a,2,2,block.timestamp+501,ID);
        vm.warp(1 days+1);
        run(G.Action.Transfer,a,TO,9,"");
        id=proposal(G.Action.Recover,USD,TO,1,"");
        quorum(id);vm.expectRevert();g.execute(id);
        id=proposal(G.Action.Register,USD,address(0),1,abi.encode(uint8(6),2,3,4));
        quorum(id);vm.expectRevert();g.execute(id);
    }
    function testFundingRoundTripAndAllowance() external {
        Token eur=Token(EUR);
        eur.mint(address(g),40e6);
        run(G.Action.Register,EUR,address(0),30e6,abi.encode(uint8(6),40e6,30e6,40e6));
        recognize(EUR,40e6);
        run(G.Action.FundingRoute,address(v),address(0),1,"");
        eur.set(1);
        uint256 id=proposal(G.Action.Fund,EUR,address(v),30e6,"");
        quorum(id);vm.expectRevert();g.execute(id);
        require(eur.allowance(address(g),address(v))==0 && g.recognized(EUR)==40e6);
        eur.set(0);g.execute(id);
        require(eur.allowance(address(g),address(v))==0 && g.recognized(EUR)==10e6);
        require(v.accounted(EUR)==30e6 && v.getAvailableLiquidity(EUR)==20e6);
        run(G.Action.Route,address(v),address(0),1,abi.encodePacked(v.withdrawEURC.selector));
        run(G.Action.Call,address(v),address(0),0,abi.encodeCall(V.withdrawEURC,(20e6)));
        require(g.unreconciled(EUR)==20e6 && v.accounted(EUR)==10e6 && v.getAvailableLiquidity(EUR)==0);
    }
    function testFundingRejectsInvisibleDonation() external {
        DustReceiver recv=new DustReceiver(address(g));
        vm.deal(address(g),1 ether);
        recognize(address(0),1 ether);
        run(G.Action.FundingRoute,address(recv),address(0),1,"");
        uint256 id=proposal(G.Action.Fund,address(0),address(recv),1 ether,"");
        quorum(id);vm.expectRevert();g.execute(id);
        require(g.recognized(address(0))==1 ether && address(g).balance==1 ether && recv.absorbed()==0);
    }
    function testFundingAllowanceAndCallbackRollback() external {
        Token eur=Token(EUR);eur.mint(address(g),40e6);
        run(G.Action.Register,EUR,address(0),30e6,abi.encode(uint8(6),40e6,30e6,40e6));
        recognize(EUR,40e6);
        run(G.Action.FundingRoute,address(v),address(0),1,"");
        uint256 id=proposal(G.Action.Fund,EUR,address(v),30e6,"");
        quorum(id);
        for(uint8 m=4;m<=5;++m){
            eur.set(m);vm.expectRevert();g.execute(id);
            require(g.recognized(EUR)==40e6 && v.accounted(EUR)==0 && eur.allowance(address(g),address(v))==0);
        }
        eur.set(0);g.execute(id);require(v.accounted(EUR)==30e6);
    }
    function testArcFundingDustAndRealConstructor() external {
        Real a=new Real();
        require(a.maximum(address(0))==1000 ether && a.daily(address(0))==5000 ether);
        require(a.maximum(EUR)==1000e6 && a.daily(EUR)==5000e6);
        require(a.maximum(BTC_ADDR)==1e6 && a.daily(BTC_ADDR)==5e6);
        vm.etch(USD,type(Shared).runtimeCode);
        v=new V(address(g));
        vm.prank(address(g));v.unpause();
        vm.deal(address(g),1 ether+99);
        recognize(address(0),1 ether+99);
        run(G.Action.FundingRoute,address(v),address(0),1,"");
        uint256 id=proposal(G.Action.Fund,address(0),address(v),99,"");
        quorum(id);vm.expectRevert();g.execute(id);
        run(G.Action.Fund,address(0),address(v),1 ether,"");
        require(v.accounted(USD)==1e6 && v.getVaultBalance(USD)==1e6 && g.recognized(address(0))==99);
    }
    function testMetadataIsNotExecutableAndRealDelegatecallStillBlocked() external {
        address destination=address(0xfeed);
        bytes memory footer=abi.encodePacked(hex"fe",keccak256("Turbo Bridge"),
            hex"a2646970667358221220",bytes32(uint256(0xf4)),hex"64736f6c63430008180033");
        vm.etch(destination,bytes.concat(hex"60206000f3",footer));
        run(G.Action.Route,destination,address(0),1,abi.encodePacked(v.pause.selector));
        vm.etch(destination,bytes.concat(hex"60006000f4",footer));
        uint256 id=proposal(G.Action.Route,destination,address(0),1,abi.encodePacked(v.pause.selector));
        quorum(id);vm.expectRevert();g.execute(id);
    }
    function testSignedNonceCannotBeReassigned() external {
        auth(ID,1e6);
        Order memory x=order(v,bytes32(uint256(2)),TO,1e6);
        x.application=keccak256("another app");
        x.circleNonce=bytes32(uint256(99));
        bytes memory sig=signature(ev.digest(x));
        vm.expectRevert();ev.authorize(x,sig);
        x.circleNonce=x.id;x.sourceTx=ID;
        sig=signature(ev.digest(x));
        vm.expectRevert();ev.authorize(x,sig);
    }
    function testRollingMidnight() external {
        g=G(payable(address(new Rolling())));
        vm.warp(1 days-600);
        vm.deal(address(g),4 ether);recognize(address(0),4 ether);
        run(G.Action.Transfer,address(0),TO,1 ether,"");
        run(G.Action.Transfer,address(0),TO,1 ether,"");
        vm.warp(1 days+1);
        uint256 id=proposal(G.Action.Transfer,address(0),TO,1 ether,"");
        quorum(id);vm.expectRevert();g.execute(id);
        vm.warp(2 days+1);
        run(G.Action.Transfer,address(0),TO,1 ether,"");
    }
    function lane(uint32 d,address a,uint32 version,uint128 cap,uint8 action,bool fast) internal {
        delayed(abi.encodeCall(E.configureRoute,(d,a,version,cap,action,fast)));
        vm.prank(address(g));ev.configureRoute(d,a,version,cap,action,fast);
    }
    function rejection(Order memory o) internal {
        bytes memory sig=signature(ev.digest(o));
        vm.expectRevert();ev.authorize(o,sig);
    }
    function testAdmitNewNetworkByMultisig() public {
        R r=g.directory();
        // Synthetic future domain on the local VM only.
        bytes memory args=abi.encodeCall(R.admitDomain,(88,123456,actor(31),TM,MT,ID));
        vm.expectRevert();r.admitDomain(88,123456,actor(31),TM,MT,ID);
        run(G.Action.Route,address(r),address(0),1,abi.encodePacked(R.admitDomain.selector));
        run(G.Action.Call,address(r),address(0),0,args);
        vm.expectRevert();vm.prank(address(g));r.admitDomain(89,5042002,actor(31),TM,MT,ID);
        vm.expectRevert();vm.prank(address(g));r.admitDomain(88,123457,actor(31),TM,MT,ID);
        lane(88,USD,0,2e6,0,false);lane(88,USD,1,0,1,false);
        Order memory o=order(v,ID,TO,2e6);
        (o.sourceChain,o.sourceToken,o.emitter,)=ev.routes(88);
        o.source=88;
        submit(v,o);
        require(o.sourceChain==123456 && v.outstanding(USD)==1);
    }
    function testGovernedRouteAndEnvironment() public {
        vm.expectRevert();vm.prank(address(g));ev.configureRoute(19,USD,0,1e6,0,false);
        vm.expectRevert();vm.prank(actor(6));ev.configureRoute(19,USD,0,1e6,0,false);
        lane(19,USD,0,1e6,0,false);
        Order memory o=order(v,ID,TO,1e6);
        o.source=19;
        (o.sourceChain,o.sourceToken,o.emitter,)=ev.routes(19);
        require(o.sourceChain==999);
        rejection(o);
        lane(19,USD,1,0,1,false);
        o.epoch=v.permissionEpoch();rejection(o);o.deadline=block.timestamp+500;o.sourceChain=998;rejection(o);
        o.sourceChain=999;o.finality=1000;rejection(o);
        o.finality=2000;o.sourceToken=EUR;rejection(o);
        (,o.sourceToken,,)=ev.routes(19);
        submit(v,o);
        lock(ID,1e6);
        vm.prank(actor(6));ev.configureRoute(19,USD,1,0,3,false);
        vm.expectRevert();pay(ID,1e6);
        vm.expectRevert();vm.prank(actor(6));ev.configureRoute(19,USD,1,0,1,false);
        vm.prank(actor(5));v.unlockLiquidity(USD,1e6,ID);
        lane(19,USD,1,0,4,false);
        (,,uint8 state,uint256 gross)=g.directory().route(address(ev),19,USD,1);
        require(state==4 && gross==0);
    }
    function testRevisionsShareExposureAndNonces() public {
        bytes memory m=prep(0,0);
        lane(0,USD,1,11e6,0,false);lane(0,USD,2,0,1,false);
        Order memory o=order(v,bytes32(uint256(2)),TO,2e6);
        rejection(o);o.routeVersion=2;rejection(o);
        o.gross=1e6;o.fee=1e4;o.net=99e4;o.burnAmount=1e6;
        o.circleNonce=bytes32(uint256(99));rejection(o);
        o.circleNonce=o.id;submit(v,o);
        require(ev.order(ID).routeVersion==1);
        vm.prank(actor(6));ev.configureRoute(0,USD,2,0,2,false);
        settle(ID,m,hex"01");
        vm.expectRevert();settle(ID,m,hex"01");
        (R.Revision memory first,uint32 version,uint8 state,uint256 gross)=g.directory().route(address(ev),0,USD,1);
        require(first.cap==80e6 && version==2 && state==2 && gross==1e6);
    }
    function testIsolatedRecoveryAndRestart() public {
        bytes memory m=prep(0,0);
        vm.prank(actor(6));ev.configureRoute(0,USD,1,0,3,false);
        vm.expectRevert();settle(ID,m,hex"01");
        vm.expectRevert();vm.prank(actor(6));ev.setRoute(0,false);
        delayed(abi.encodeCall(E.approveRecovery,(ID,TO,10e6,ID)));
        vm.prank(address(g));ev.approveRecovery(ID,TO,10e6,ID);
        t.mint(TO,10e6);vm.prank(TO);v.restore(ID,10e6,ID);
        lane(0,USD,1,0,1,false);
        settle(ID,m,hex"01");
        require(v.surplus(USD)==10e6 && v.outstanding(USD)==0);
    }
    function testFastOnlyByOptIn() public {
        Order memory o=order(v,ID,TO,1e6);
        o.finality=1000;rejection(o);
        lane(0,USD,1,2e6,0,true);lane(0,USD,2,0,1,false);
        o=order(v,ID,TO,1e6);o.finality=1000;o.routeVersion=2;
        submit(v,o);lock(ID,1e6);pay(ID,1e6);
        vm.prank(actor(5));ev.bindMessage(ID,o.circleNonce);
        bytes memory m=message(ID,1e6);
        vm.expectRevert();settle(ID,m,hex"01");
        m[142]=0x03;m[143]=0xe8;m[146]=0x03;m[147]=0xe7;
        vm.expectRevert();settle(ID,m,hex"01");
        m[147]=0xe8;settle(ID,m,hex"01");
        require(v.outstanding(USD)==0);
    }
    function testPostDeploymentAssetRiskAndPrecision() public {
        address a=address(new Token());
        delayed(abi.encodeCall(V.addAsset,(a,18,type(uint128).max,a.codehash)));
        vm.expectRevert();vm.prank(address(g));v.addAsset(a,18,type(uint128).max,a.codehash);
        delayed(abi.encodeCall(V.addAsset,(a,6,type(uint128).max,a.codehash)));
        vm.prank(address(g));v.addAsset(a,6,type(uint128).max,a.codehash);
        require(v.depositLimit(a)==0);
        uint256[10] memory x=[uint256(0),0,0,1e30,1e29,1e28,1e30,1e30,1e30,1e31];
        delayed(abi.encodeCall(E.updateRisk,(a,x)));
        vm.prank(address(g));ev.updateRisk(a,x);
        delayed(abi.encodeCall(V.setFulfillment,(a,true)));
        vm.prank(address(g));v.setFulfillment(a,true);
        require(v.policy(a).fulfill && v.depositLimit(a)==1e30);
        delayed(abi.encodeCall(E.configureRoute,(0,a,0,100,0,false)));
        vm.expectRevert();vm.prank(address(g));ev.configureRoute(0,a,0,100,0,false);
    }
    function testPairRequiresServiceIdentity() public {
        R r=g.directory();
        (address source,bytes32 id,)=r.assets(0,EUR);
        vm.expectRevert();vm.prank(address(g));r.admitPair(3,BTC_ADDR,source,id,8,ID);
        vm.expectRevert();vm.prank(address(g));r.admitPair(3,EUR,source,id,8,ID);
        vm.expectRevert();vm.prank(actor(6));r.admitPair(3,EUR,source,id,6,ID);
        // Local-only synthetic admission. This does not certify an Arbitrum EURC pair.
        vm.prank(address(g));r.admitPair(3,EUR,source,id,6,ID);
        lane(3,EUR,0,2e6,0,false);
        vm.expectRevert();vm.prank(address(g));r.admitPair(3,EUR,source,id,6,ID);
    }
    function testCCTPxCallbackMock() public {_expanded(0);}
    function testExpandedManagerAndDuplicateCallback() public {_expanded(1);}
    function _expanded(uint8 adversarial) internal {
        delayed(abi.encodeCall(V.setFulfillment,(EUR,true)));
        vm.prank(address(g));v.setFulfillment(EUR,true);
        Token(EUR).mint(actor(7),100e6);
        vm.prank(actor(7));v.depositEURC(100e6);
        lane(0,EUR,0,10e6,0,false);lane(0,EUR,1,0,1,false);
        Order memory o=order(v,ID,TO,10e6);
        o.asset=EUR;o.emitter=SVC;
        bytes32 tokenId;
        (o.sourceToken,tokenId,)=g.directory().assets(0,EUR);
        bytes memory body=abi.encode(ID,tokenId,EUR,o.gross);
        o.payloadHash=keccak256(body);
        o.sourceToken=BURN;rejection(o);
        (o.sourceToken,,)=g.directory().assets(0,EUR);
        submit(v,o);
        vm.prank(actor(8));v.lockLiquidity(EUR,o.gross,ID);
        vm.prank(actor(8));v.fulfillAndPayWithFee(EUR,o.gross,o.fee,ID,TO);
        Token(EUR).mint(actor(9),o.gross);vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(EUR,o.gross,ID);
        vm.prank(actor(5));ev.bindMessage(ID,o.circleNonce);
        bytes memory m=abi.encodePacked(uint32(1),uint32(0),uint32(26),o.circleNonce,word(SVC),word(SVC),word(address(v)),uint32(2000),uint32(2000),body);
        if(adversarial==2){
            Messenger(MT).mark(o.circleNonce,1);
            Token(EUR).mint(address(v),o.gross);
            bytes memory cert=_certificate(m,ID,5 days);
            MockService(SVC).changeManager(MT);
            vm.expectRevert();_receipt(m,cert);
            cert=_certificate(m,ID,5 days);
            vm.etch(MT,bytes.concat(type(Messenger).runtimeCode,hex"00"));
            vm.expectRevert();_receipt(m,cert);
            cert=_certificate(m,ID,5 days);
            _receipt(m,cert);
            require(v.intentState(ID)==V.State.Settled && v.books(EUR).pending==0);
            return;
        }
        if(adversarial!=0){
            vm.expectRevert();settle(ID,m,hex"09");
            vm.expectRevert();settle(ID,m,hex"0a");
            MockService(SVC).changeManager(MT);
            vm.expectRevert();settle(ID,m,hex"07");
            MockService(SVC).changeManager(address(0));
            bytes memory openCaller=abi.encodePacked(uint32(1),uint32(0),uint32(26),o.circleNonce,word(SVC),word(SVC),bytes32(0),uint32(2000),uint32(2000),body);
            vm.expectRevert();settle(ID,openCaller,hex"07");
            openCaller[139]=0x01;
            vm.expectRevert();settle(ID,openCaller,hex"07");
            require(!ev.usedNonce(o.circleNonce) && Messenger(MT).usedNonces(o.circleNonce)==0 && v.progress(ID).received==0);
        }
        vm.expectRevert();settle(ID,bytes.concat(m,hex"01"),hex"07");
        vm.expectRevert();settle(ID,m,hex"08");
        settle(ID,m,hex"07");
        require(v.outstanding(EUR)==0 && v.getVaultBalance(USD)==100e6);
        vm.expectRevert();settle(ID,m,hex"07");
    }
    function testStructuralFeeAndServiceCollision() public {
        require(v.MAX_FEE()==500 && v.feeLimit()==500);
        for(uint256 n=501;n<=2000;n+=1499){
            delayed(abi.encodeCall(V.updateGlobal,(n,3600)));
            vm.expectRevert();vm.prank(address(g));v.updateGlobal(n,3600);
        }
        bytes32 module=keccak256("New service");
        vm.expectRevert();v.setFee(USD,module,500);
        vm.prank(address(g));v.setFee(USD,module,500);
        uint256 version=v.feeVersion();
        vm.prank(actor(5));bytes32 key=ev.bill(USD,module,ID,ID,TO,20e6);
        vm.expectRevert();vm.prank(actor(5));ev.bill(EUR,keccak256("Invoices"),ID,ID,TO,20e6);
        delayed(abi.encodeCall(V.updateGlobal,(250,3600)));
        vm.prank(address(g));v.updateGlobal(250,3600);
        vm.expectRevert();vm.prank(actor(5));ev.bill(USD,module,ID,bytes32(uint256(2)),TO,20e6);
        vm.prank(address(g));v.setFee(USD,module,200);
        require(ev.receipt(key).due==1e6 && ev.receipt(key).version==version);
        t.mint(TO,1e6);vm.prank(TO);v.collectFee(USD,module,key,1e6);
        auth(ID,10e6);
        vm.expectRevert();vm.prank(actor(5));ev.bill(USD,module,keccak256("app"),ID,TO,10e6);
        vm.prank(address(g));v.setTurboFeeBps(200);
        lock(ID,10e6);pay(ID,10e6);
        require(v.intent(ID).fee==100000);
    }
    function testBatchCreditRequiresFreshBalance() public {
        address src=actor(7);
        uint256[] memory amounts=new uint256[](2);
        amounts[0]=2;amounts[1]=5;
        bytes32[] memory refs=new bytes32[](2);refs[0]=ID;refs[1]=ID;
        vm.deal(address(g),100);vm.deal(src,100);
        vm.expectRevert();vm.prank(src);g.creditDeposits{value:7}(address(0),amounts,refs);
        run(G.Action.DepositSource,src,address(0),1,"");
        vm.expectRevert();vm.prank(src);g.creditDeposits{value:7}(address(0),amounts,refs);
        refs[1]=bytes32(uint256(2));
        vm.expectRevert();vm.prank(src);g.creditDeposits{value:6}(address(0),amounts,refs);
        vm.prank(src);g.creditDeposits{value:7}(address(0),amounts,refs);
        require(g.recognized(address(0))==7 && g.unreconciled(address(0))==100);
        vm.expectRevert();vm.prank(src);g.creditDeposits{value:7}(address(0),amounts,refs);
        run(G.Action.Register,EUR,address(0),1000,abi.encode(uint8(6),uint256(2000),uint256(10000),uint256(20000)));
        Token(EUR).mint(src,21);
        vm.expectRevert();vm.prank(src);g.creditDeposits(EUR,amounts,refs);
        refs[0]=bytes32(uint256(3));refs[1]=bytes32(uint256(4));
        Token(EUR).set(1);
        vm.expectRevert();vm.prank(src);g.creditDeposits(EUR,amounts,refs);
        Token(EUR).set(0);
        vm.prank(src);g.creditDeposits(EUR,amounts,refs);
        require(g.recognized(EUR)==7);
        run(G.Action.DepositSource,src,address(0),0,"");
        refs[0]=bytes32(uint256(5));refs[1]=bytes32(uint256(6));
        vm.expectRevert();vm.prank(src);g.creditDeposits(EUR,amounts,refs);
    }
    function governed(address target,bytes memory data) internal {
        run(G.Action.Route,target,address(0),1,abi.encodePacked(bytes4(data)));
        run(G.Action.Call,target,address(0),0,data);
    }
    function testMigrateGovernanceWithUnsettledOrder() public {
        bytes memory m=prep(0,0);
        R r=g.directory();
        G next=new G();
        vm.expectRevert();vm.prank(address(g));v.transferOwnership(address(next));
        governed(address(r),abi.encodeCall(R.bindVault,(address(v))));
        vm.expectRevert();vm.prank(address(g));r.bindVault(address(v));
        vm.expectRevert();vm.prank(address(g));v.transferOwnership(address(ev));
        governed(address(v),abi.encodeCall(V.transferOwnership,(address(next))));
        governed(address(v),abi.encodeCall(V.cancelOwnershipTransfer,()));
        vm.expectRevert();vm.prank(address(next));v.acceptOwnership();
        governed(address(v),abi.encodeCall(V.transferOwnership,(address(next))));
        address previous=address(g);
        g=next;
        governed(address(v),abi.encodeCall(V.acceptOwnership,()));
        require(v.owner()==address(g) && r.governor()==address(g) && address(ev.registry())==address(r));
        vm.expectRevert();vm.prank(previous);v.pause();
        vm.expectRevert();vm.prank(previous);r.admitDomain(20,123456,actor(31),TM,MT,ID);
        governed(address(r),abi.encodeCall(R.admitDomain,(20,123456,actor(31),TM,MT,ID)));
        settle(ID,m,hex"01");
        require(v.outstanding(USD)==0);
    }
    function testAdmitChecksEnvironmentAndNativeIds() public {
        R r=g.directory();
        uint32[10] memory unavailable=[uint32(4),5,8,9,17,25,26,27,0,type(uint32).max];
        for(uint256 j=0;j<unavailable.length;j++){
            vm.expectRevert();vm.prank(address(g));r.admitDomain(unavailable[j],123456,actor(31),TM,MT,ID);
        }
        vm.expectRevert();vm.prank(address(g));r.admitDomain(20,123456,actor(31),MT,TM,ID);
        vm.expectRevert();vm.prank(address(g));r.admitDomain(20,84532,actor(31),TM,MT,ID);
        vm.expectRevert();vm.prank(address(g));r.admitDomain(20,123456,actor(31),TM,MT,0);
    }
    function testRetirementPreservesIsolation() public {
        bytes memory m=prep(0,0);
        R r=g.directory();
        delayed(abi.encodeCall(E.configureRoute,(0,USD,1,0,1,false)));
        vm.prank(actor(6));ev.configureRoute(0,USD,1,0,3,false);
        vm.expectRevert();vm.prank(address(g));ev.configureRoute(0,USD,1,0,1,false);
        delayed(abi.encodeCall(E.configureRoute,(0,USD,1,0,4,false)));
        vm.expectRevert();vm.prank(address(g));ev.configureRoute(0,USD,1,0,4,false);
        delayed(abi.encodeCall(E.approveRecovery,(ID,TO,10e6,ID)));
        vm.prank(address(g));ev.approveRecovery(ID,TO,10e6,ID);
        t.mint(TO,10e6);vm.prank(TO);v.restore(ID,10e6,ID);
        lane(0,USD,1,0,4,false);
        require(r.isolated(address(ev),0,USD));
        vm.expectRevert();settle(ID,m,hex"01");
        vm.expectRevert();vm.prank(actor(6));ev.configureRoute(0,USD,1,0,5,false);
        lane(0,USD,1,0,5,false);
        require(!r.isolated(address(ev),0,USD));
        (,,uint8 state,)=r.route(address(ev),0,USD,1);require(state==4);
        delayed(abi.encodeCall(E.configureRoute,(0,USD,1,0,1,false)));
        vm.expectRevert();vm.prank(address(g));ev.configureRoute(0,USD,1,0,1,false);
        settle(ID,m,hex"01");require(v.surplus(USD)==10e6);
        vm.expectRevert();settle(ID,m,hex"01");
    }
    function testStaticTupleEncoding() public {
        V.Policy memory p=v.policy(USD);
        require(p.decimals==6 && p.withdraw && p.deposit && p.fulfill && p.single==100e6);
        uint256[10] memory x=[uint256(10e6),25e6,5e6,80e6,70e6,50e6,100e6,100e6,100e6,200e6];
        require(keccak256(abi.encode(p.limits))==keccak256(abi.encode(x)));
        auth(ID,10e6);lock(ID,10e6);
        V.Intent memory i=v.intent(ID);
        require(i.asset==USD && i.beneficiary==TO && i.gross==10e6 && i.fee==100000 && i.net==9900000);
        require(i.locked && i.operator==actor(8) && i.deadline>block.timestamp && i.proof==0 && i.epoch==0);
        pay(ID,10e6);
        V.Book memory b=v.books(USD);
        require(b.locked==0 && b.deposits==100e6 && b.pending==10e6 && b.retained==100000 && b.payments==9900000);
        require(b.withdrawn+b.reimbursed+b.earned+b.revenue==0);
        V.Reconciliation memory r=v.progress(ID);
        require(r.paidAt==block.timestamp && r.received==0 && r.excess==0 && r.status==V.Resolution.Due);
    }
    function testRollingVaultAndStructuralHeadroom() public {
        RV rv=new RV(address(g));
        vm.prank(address(g));rv.unpause();
        vm.prank(actor(7));rv.depositUSDC(80e6);vm.prank(actor(7));rv.depositUSDC(20e6);
        require(rv.ROLLING() && rv.MAX_FEE()==800 && rv.getAvailableLiquidity(USD)==100e6);
        vm.prank(address(g));rv.schedule(keccak256(abi.encodeCall(RV.updateGlobal,(800,3600))));
        vm.warp(3 days-10);
        vm.prank(address(g));rv.withdrawUSDC(70e6);
        vm.warp(3 days+10);
        vm.prank(address(g));rv.updateGlobal(800,3600);
        require(rv.feeLimit()==800);
        vm.expectRevert();vm.prank(address(g));rv.withdrawUSDC(11e6);
        vm.prank(address(g));rv.withdrawUSDC(10e6);
        vm.warp(4 days);
        vm.prank(address(g));rv.withdrawUSDC(20e6);
        require(rv.accounted(USD)==0);
    }
    function testEightVerifiersDoNotRequireEightSignatures() public {
        for(uint256 j=100;j<105;j++){
            delayed(abi.encodeCall(E.rotate,(address(0),actor(j),2)));
            vm.prank(address(g));ev.rotate(address(0),actor(j),2);
        }
        require(ev.count()==8 && ev.threshold()==2);
        delayed(abi.encodeCall(E.rotate,(address(0),actor(105),2)));
        vm.expectRevert();vm.prank(address(g));ev.rotate(address(0),actor(105),2);
        auth(ID,1e6);lock(ID,1e6);pay(ID,1e6);
        require(v.outstanding(USD)==1);
    }
    function testFuzzFreshBatchAndDonation(uint128 x,uint128 y) public {
        address src=actor(7);
        run(G.Action.DepositSource,src,address(0),1,"");
        uint256 n=uint256(x)+1;
        vm.deal(address(g),y);vm.deal(src,n);
        uint256[] memory amounts=new uint256[](1);amounts[0]=n;
        bytes32[] memory refs=new bytes32[](1);refs[0]=ID;
        vm.prank(src);g.creditDeposits{value:n}(address(0),amounts,refs);
        require(g.recognized(address(0))==n && g.unreconciled(address(0))==y);
    }
    function testBatchBoundAndEmergency() public {
        address src=actor(7);
        run(G.Action.DepositSource,src,address(0),1,"");
        uint256[] memory amounts=new uint256[](65);
        bytes32[] memory refs=new bytes32[](65);
        for(uint256 j=0;j<65;j++){amounts[j]=1;refs[j]=bytes32(j+1);}
        vm.deal(src,100);
        vm.expectRevert();vm.prank(src);g.creditDeposits{value:65}(address(0),amounts,refs);
        assembly ("memory-safe") { mstore(refs,64) mstore(amounts,64) }
        vm.prank(src);g.creditDeposits{value:64}(address(0),amounts,refs);
        require(g.recognized(address(0))==64);
        vm.prank(actor(4));g.pause();
        for(uint256 j=0;j<64;j++)refs[j]=bytes32(j+100);
        vm.deal(src,100);
        vm.expectRevert();vm.prank(src);g.creditDeposits{value:64}(address(0),amounts,refs);
        require(!g.recognizedReference(bytes32(uint256(100))));
    }
    function testFuzzConcurrent(uint32 x,uint32 y) public {
        uint256 a=1+x%40e6;uint256 b=1+y%40e6;
        bytes32 other=bytes32(uint256(2));
        auth(ID,a);lock(ID,a);auth(other,b);lock(other,b);
        require(v.getAvailableLiquidity(USD)==90e6-a-b);
        pay(ID,a);
        vm.prank(actor(5));v.unlockLiquidity(USD,b,other);
        require(v.getAvailableLiquidity(USD)==90e6-a);
        vm.prank(actor(5));ev.bindMessage(ID,bytes32(uint256(99)));
        settle(ID,message(ID,a),hex"01");
        require(v.getAvailableLiquidity(USD)==90e6);
    }
}

contract Flow is Signing {
    Vm constant vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    V immutable v;
    address immutable admin;
    address immutable operator;
    address immutable usd;
    uint256 seq;
    uint256 public reserved;
    uint256 public owed;
    bytes32[] ids;
    constructor(V vault,address a,address op) {v=vault;admin=a;operator=op;usd=vault.USDC();}
    function reserve(uint32 amount) public {
        uint256 free=v.getAvailableLiquidity(usd);
        if(free==0||reserved+owed>=70e6)return;
        uint256 n=1+amount%10e6;
        if(n>free || n+reserved+owed>70e6)return;
        bytes32 id=bytes32(++seq);
        submit(v,order(v,id,address(1234),n));
        vm.prank(operator);v.lockLiquidity(usd,n,id);ids.push(id);reserved+=n;
    }
    function complete(uint256 seed,bool cancel) public {
        if(ids.length==0)return;
        uint256 k=seed%ids.length;
        bytes32 id=ids[k];ids[k]=ids[ids.length-1];ids.pop();
        V.Intent memory i=v.intent(id);
        if(cancel){vm.prank(admin);v.unlockLiquidity(usd,i.gross,id);}
        else{vm.prank(operator);v.fulfillAndPayWithFee(usd,i.gross,i.fee,id,i.beneficiary);owed+=i.gross;}
        reserved-=i.gross;
    }
}

contract FundedTest is Signing {
    function treasuryAuthority() external pure returns(bytes32){return keccak256("ContractForge Governance V4.9 Fixed");}
    Vm constant vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    function actor(uint256 i) internal pure returns(address){if(i==5)return vm.addr(0xa11ce);return address(uint160(uint256(keccak256(abi.encodePacked("local test ",vm.toString(i))))));}
    function testExactPullAndZeroFee() public {
        address usd=0x3600000000000000000000000000000000000000;
        vm.chainId(5042);
        vm.etch(usd,type(Token).runtimeCode);
        vm.etch(0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1,type(Token).runtimeCode);
        vm.etch(0x171A4217b86A807A64eB94757Db6849fb4bDbAA0,type(BTC).runtimeCode);
        FundedVault v=new FundedVault(address(this));
        v.unpause();v.setTurboFeeBps(0);
        Token t=Token(usd);
        bytes32 id=keccak256("funded");
        t.mint(actor(7),40e6);
        vm.prank(actor(7));v.depositUSDC(40e6);
        FOrder memory o;
        o.asset=usd;o.id=id;o.gross=30e6;o.net=o.gross;o.beneficiary=address(4321);
        o.sourceChain=8453;o.source=6;o.sourceToken=BURN;o.sourceTx=id;o.sourceSender=address(5);
        o.deadline=block.timestamp+60;o.nonce=id;o.epoch=v.permissionEpoch();
        o.application=id;o.operator=actor(8);o.emitter=actor(17);
        v.evidence().authorize(o,signature(v.evidence().digest(o)));
        vm.prank(actor(8));v.lockLiquidity(usd,30e6,id);
        vm.prank(actor(8));v.fulfillAndPay(usd,30e6,id,address(4321));
        t.mint(address(v),30e6);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(usd,30e6,id);
        require(uint8(v.intentState(id))==2);
        t.mint(actor(9),30e6);
        require(v.getAvailableLiquidity(usd)==0);
        vm.prank(actor(9));v.settleLiquidity(usd,29e6,id);
        require(v.getAvailableLiquidity(usd)==0 && uint8(v.intentState(id))==2);
        vm.prank(actor(9));v.settleLiquidity(usd,1e6,id);
        require(v.getAvailableLiquidity(usd)==30e6);
        require(uint8(v.intentState(id))==3 && v.getVaultBalance(usd)==70e6);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(usd,30e6,id);
    }
}

contract EmptyTarget {
    bytes32 public controlReceipt;
    function unpause() external {}
    function stops() external pure returns(uint256){return 0;}
}

contract NativeTest is Signing {
    Vm constant vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    NativeVault vault;
    bool reject;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("ContractForge Governance V4.9 Fixed");}
    receive() external payable {
        require(!reject);
        (bool ok,)=address(vault).call(abi.encodeCall(NativeVault.withdraw,(address(0),1)));
        require(!ok);
        (ok,)=address(vault).staticcall(abi.encodeCall(NativeVault.getVaultBalance,(address(0))));
        require(!ok);
    }
    function pairProposal(NativeGov g,NativeGov.Action action,address a) private returns(uint256 id){
        address one=address(uint160(uint256(keccak256("local test 1"))));
        address two=address(uint160(uint256(keccak256("local test 2"))));
        vm.prank(one);id=g.propose(action,a,address(0),0,"");
        vm.prank(one);g.approve(id);vm.prank(two);g.approve(id);
    }
    function testPairGovernanceOutsideArc() public {
        vm.chainId(1);
        NativeGov g=new NativeGov();
        vault=new NativeVault(address(g));
        uint256 id=pairProposal(g,NativeGov.Action.PairVault,address(vault));
        vm.expectRevert();g.execute(id);
        vm.warp(block.timestamp+61);g.execute(id);
        require(g.pairedVault()==address(vault));
        address op=address(uint160(uint256(keccak256("local test 8"))));
        id=pairProposal(g,NativeGov.Action.AddSigner,op);
        vm.warp(block.timestamp+61);vm.expectRevert();g.execute(id);
        require(!g.signer(op));
    }
    function testNativeFundedRecovery() public {
        vm.chainId(1);vault=new NativeVault(address(this));
        NOrder memory o;
        bytes32 id=keccak256("receipt");
        o.id=id;o.sourceChain=8453;o.sourceTx=id;o.sourceSender=address(43);o.sourceToken=BURN;
        o.gross=1;o.net=1;o.beneficiary=address(421);o.deadline=block.timestamp+60;
        o.epoch=vault.permissionEpoch();o.application=id;o.nonce=id;
        o.emitter=address(uint160(uint256(keccak256("local test 17"))));
        o.epoch=vault.permissionEpoch()+1;
        o.deadline=block.timestamp+86460;
        bytes32 subject=vault.evidence().digest(o);
        vault.schedule(keccak256(abi.encodeWithSignature("review(bytes32,bytes32)",subject,id)));
        vm.warp(block.timestamp+86401);
        vault.evidence().review(subject,id);
        vault.evidence().recoverOrder(o,signature(subject));
        address payer=address(uint160(uint256(keccak256("local test 9"))));
        vm.deal(payer,2);vm.prank(payer);vault.settleNative{value:1}(id);
        vm.expectRevert();vm.prank(payer);vault.settleNative{value:1}(id);
        vault.unpause();vault.claimCancelled(id,1);
        require(address(421).balance==1 && vault.accounted(address(0))==0);
    }
    function testNativeQuarantineBindsTopLevelPayment() public {
        vm.chainId(1);
        vault=new NativeVault(address(this));
        vault.unpause();
        vm.deal(address(vault),11 ether);
        require(vault.quarantine(address(0))==11 ether && vault.getAvailableLiquidity(address(0))==0);
        bytes memory recognition=abi.encodeCall(NativeVault.reconcile,(address(0),11 ether,false));
        vault.schedule(keccak256(recognition));
        vm.warp(block.timestamp+86401);
        vm.expectRevert();vault.reconcile(address(0),11 ether,false);
        bytes32 transaction=keccak256("top-level transfer");
        bytes32 root=keccak256("approved finality report");
        bytes memory prefix=abi.encode(transaction,type(uint256).max,keccak256("block"),root,block.timestamp+3 days);
        bytes32 d=keccak256(abi.encode(vault.evidence().separator(),address(vault.evidence()),
            vault.permissionEpoch()+1,E.attestCredit.selector,address(0),11 ether,keccak256(prefix)));
        vault.schedule(keccak256(abi.encodeWithSignature("review(bytes32,bytes32)",d,root)));
        vm.warp(block.timestamp+86401);
        vault.evidence().review(d,root);
        bytes memory proof=bytes.concat(prefix,signature(d));
        address settlement=address(uint160(uint256(keccak256("local test 9"))));
        NE witness=vault.evidence();
        vm.prank(settlement);witness.attestCredit(address(0),11 ether,proof);
        vault.schedule(keccak256(recognition));
        vm.warp(block.timestamp+86401);
        vault.reconcile(address(0),11 ether,false);
        bytes32 key=keccak256(abi.encode(block.chainid,abi.encode(transaction,type(uint256).max)));
        require(vault.usedProof(key) && vault.getAvailableLiquidity(address(0))==1 ether);
        require(vault.quarantine(address(0))==0 && vault.accounted(address(0))==11 ether);
    }
    function testNativeReentryAndRollback() external {
        vm.chainId(1);
        vault=new NativeVault(address(this));
        vault.unpause();
        address depositor=address(uint160(uint256(keccak256("local test 7"))));
        vm.deal(depositor,30 ether);
        vm.prank(depositor);vault.deposit{value:30 ether}(address(0),30 ether);
        reject=true;vm.expectRevert();vault.withdraw(address(0),15 ether);
        require(vault.accounted(address(0))==30 ether);
        reject=false;vault.withdraw(address(0),15 ether);
        require(vault.getAvailableLiquidity(address(0))==5 ether);
    }
}
