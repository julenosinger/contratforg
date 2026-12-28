// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {ElligenttTreasury as G} from "./Governance.sol";
import {ElligenttTreasuryVaultV2 as V} from "./Vault.sol";

import {FundedVault} from "./Funded.sol";

interface Vm {
    function prank(address) external;
    function warp(uint256) external;
    function chainId(uint256) external;
    function expectRevert() external;
    function etch(address,bytes calldata) external;
    function deal(address,uint256) external;
    function toString(uint256) external pure returns(string memory);
}
contract Token {
    mapping(address=>uint256) public balanceOf;
    uint8 public mode;
    function set(uint8 m) external {mode=m;}
    function decimals() external pure virtual returns(uint8){return 6;}
    function mint(address to,uint256 n) external {balanceOf[to]+=n;}
    function transferFrom(address from,address to,uint256 n) external returns(bool){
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
contract Messenger {
    function receiveMessage(bytes calldata m,bytes calldata att) external returns(bool){
        require(att[0]!=0);
        Token(0x3600000000000000000000000000000000000000).mint(msg.sender,uint256(bytes32(m[216:248]))-(att[0]==0x02?1:0));
        return true;
    }
}
contract T1 {
    Vm constant vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    address constant USD=0x3600000000000000000000000000000000000000;
    address constant EUR=0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1;
    address constant BTC_ADDR=0x171A4217b86A807A64eB94757Db6849fb4bDbAA0;
    address constant MT=0x81D40F21F12A8F0E3252Bccb954D722d4c464B64;
    address constant TM=0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d;
    address constant TO=address(0xbeef);
    G g; V v; Token t; Flow flow;
    bytes32 constant ID=bytes32(uint256(1));
    function actor(uint256 i) public pure returns(address){return address(uint160(uint256(keccak256(abi.encodePacked("local test ",vm.toString(i))))));}
    function setUp() public {
        vm.chainId(5042);
        vm.etch(USD,type(Token).runtimeCode);vm.etch(EUR,type(Token).runtimeCode);vm.etch(BTC_ADDR,type(BTC).runtimeCode);
        vm.etch(MT,type(Messenger).runtimeCode);vm.etch(TM,type(Messenger).runtimeCode);
        g=new G(); v=new V(address(g)); t=Token(USD);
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
    }
    function proposal(G.Action k,address a,address b,uint256 n,bytes memory data) internal returns(uint256 id){
        vm.prank(actor(1));id=g.propose(k,a,b,n,data);
    }
    function quorum(uint256 id) internal {
        vm.prank(actor(1));g.approve(id);
        vm.prank(actor(2));g.approve(id);
        vm.warp(block.timestamp+61);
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
        uint256 id=proposal(G.Action.Call,address(v),address(0),0,abi.encodeWithSelector(sel,50));
        quorum(id);vm.expectRevert();g.execute(id);
        id=proposal(G.Action.Route,address(v),address(0),1,abi.encodePacked(sel));
        quorum(id);g.execute(id);
        id=proposal(G.Action.Call,address(v),address(0),0,abi.encodeWithSelector(sel,50));
        quorum(id);g.execute(id);
        require(v.turboFeeBps()==50);
        id=proposal(G.Action.Transfer,address(0),TO,1 ether,"");
        quorum(id);vm.expectRevert();g.execute(id);
        require(g.pending(id));
        vm.deal(address(g),3 ether);g.execute(id);
        require(TO.balance==1 ether);
        id=proposal(G.Action.Transfer,address(0),TO,2 ether,"");
        quorum(id);vm.expectRevert();g.execute(id);
    }
    function testNoCodeAndRoles() public {
        vm.expectRevert();new V(TO);
        vm.etch(EUR,"");vm.expectRevert();new V(address(g));
        vm.expectRevert();v.addOperator(TO);
        vm.prank(address(g));v.transferOwnership(TO);
        vm.expectRevert();v.acceptOwnership();
        vm.prank(TO);v.acceptOwnership();require(v.owner()==TO);
        vm.prank(TO);vm.expectRevert();v.setTurboFeeBps(501);
        vm.prank(actor(6));v.pause();
        vm.expectRevert();vm.prank(TO);v.withdrawUSDC(1);
        vm.expectRevert();vm.prank(actor(6));v.unpause();
    }
    function auth(bytes32 id,uint256 n) internal {
        vm.prank(actor(5));v.authorize(id,USD,TO,n,0,block.timestamp+500,id);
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
        vm.deal(address(g),4 ether);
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
        auth(bytes32(uint256(2)),40e6);
        vm.expectRevert();lock(bytes32(uint256(2)),40e6);
        vm.expectRevert();vm.prank(address(g));v.withdrawUSDC(41e6);
        vm.expectRevert();vm.prank(actor(5));v.unlockLiquidity(EUR,50e6,ID);
        vm.expectRevert();vm.prank(actor(8));v.fulfillAndPayWithFee(USD,50e6,500000,ID,address(this));
        vm.expectRevert();pay(ID,49e6);
        vm.warp(block.timestamp+501);
        vm.expectRevert();pay(ID,50e6);
        v.unlockLiquidity(USD,50e6,ID);
        require(uint8(v.intentState(ID))==4);
        vm.expectRevert();auth(ID,50e6);
    }
    function word(address a) internal pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function message(bytes32 id,uint256 n) internal view returns(bytes memory){
        bytes memory header=abi.encodePacked(uint32(1),uint32(0),uint32(26),bytes32(uint256(99)),word(TM),word(TM),word(address(v)),uint32(2000),uint32(2000));
        bytes memory burn=abi.encodePacked(uint32(1),word(v.BURN_TOKEN()),word(address(v)),n,word(TO));
        return bytes.concat(header,burn,abi.encode(uint256(0),uint256(0),uint256(0),id));
    }
    function settle(bytes32 id,bytes memory m,bytes memory att) internal {
        vm.prank(actor(9));v.receiveCctp(id,m,att);
    }
    function testCctpAndAccounting() public {
        vm.expectRevert();pay(ID,20e6);
        auth(ID,20e6);lock(ID,20e6);pay(ID,20e6);
        vm.expectRevert();pay(ID,20e6);
        require(t.balanceOf(TO)==19800000 && v.getAvailableLiquidity(USD)==70e6);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(USD,20e6,ID);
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
        v.collectFee(USD,k,ID,10e6);
        vm.expectRevert();v.collectFee(USD,k,ID,10e6);
        require(v.earnedByModule(USD,k)==200000 && v.getAvailableLiquidity(USD)==91e6);
        vm.prank(actor(10));v.rebalance(USD,actor(11),20e6);
        vm.expectRevert();vm.prank(actor(10));v.rebalance(USD,TO,1);
    }
    function testFuzzConcurrent(uint32 x,uint32 y) public {
        uint256 a=1+x%40e6;uint256 b=1+y%40e6;
        bytes32 other=bytes32(uint256(2));
        auth(ID,a);lock(ID,a);auth(other,b);lock(other,b);
        require(v.getAvailableLiquidity(USD)==90e6-a-b);
        pay(ID,a);
        vm.prank(actor(5));v.unlockLiquidity(USD,b,other);
        require(v.getAvailableLiquidity(USD)==90e6-a);
        settle(ID,message(ID,a),hex"01");
        require(v.getAvailableLiquidity(USD)==90e6);
    }
}

contract Flow {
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
        vm.prank(admin);v.authorize(id,usd,address(1234),n,0,block.timestamp+600,id);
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

contract FundedTest {
    Vm constant vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    function actor(uint256 i) internal pure returns(address){return address(uint160(uint256(keccak256(abi.encodePacked("local test ",vm.toString(i))))));}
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
        vm.prank(actor(5));v.authorize(id,usd,address(4321),30e6,6,block.timestamp+60,id);
        vm.prank(actor(8));v.lockLiquidity(usd,30e6,id);
        vm.prank(actor(8));v.fulfillAndPay(usd,30e6,id,address(4321));
        t.mint(address(v),30e6);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(usd,30e6,id);
        require(uint8(v.intentState(id))==2);
        t.mint(actor(9),30e6);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(usd,29e6,id);
        vm.prank(actor(9));v.settleLiquidity(usd,30e6,id);
        require(uint8(v.intentState(id))==3 && v.getVaultBalance(usd)==70e6);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(usd,30e6,id);
    }
}
