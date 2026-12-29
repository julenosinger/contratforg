// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {Token, BTC, Messenger, MockService, Shared, Signing, Vm, SVC} from "./T1.t.sol";
import {WideTreasury as A,TreasuryRouteRegistry as R} from "./WideA.sol";
import {WideVault as B,TreasuryEvidence as E,Order} from "./WideB.sol";

contract CapacityTests is Signing {
    Vm constant vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    address constant USD=0x3600000000000000000000000000000000000000;
    address constant EUR=0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1;
    address constant BTC_ADDR=0x171A4217b86A807A64eB94757Db6849fb4bDbAA0;
    address constant MT=0x81D40F21F12A8F0E3252Bccb954D722d4c464B64;
    address constant TM=0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d;
    address constant TO=address(0xbeef);
    uint256 constant BIG=1<<170;
    uint256 constant MAX=type(uint256).max;
    bytes32 constant ID=bytes32(uint256(99));
    Ledger ledger;
    A g; B v; E e; Token t;
    function actor(uint256 i) internal pure returns(address){
        return i==5?vm.addr(0xa11ce):address(uint160(uint256(keccak256(abi.encodePacked("local test ",vm.toString(i))))));
    }
    function setUp() public {
        vm.chainId(5042);vm.warp(2 days);
        vm.etch(USD,type(Token).runtimeCode);vm.etch(EUR,type(Token).runtimeCode);vm.etch(BTC_ADDR,type(BTC).runtimeCode);
        vm.etch(MT,type(Messenger).runtimeCode);vm.etch(TM,type(Messenger).runtimeCode);vm.etch(SVC,type(MockService).runtimeCode);
        g=new A();v=new B(address(g));e=v.evidence();t=Token(USD);
        vm.prank(address(g));v.unpause();
        ledger=new Ledger(v,t,actor(7));
    }
    function targetContracts() public view returns(address[] memory targets){
        targets=new address[](1);
        targets[0]=address(ledger);
    }
    function invariantGovernedCapital() public view {
        require(v.accounted(USD)==ledger.capital());
        require(v.getAvailableLiquidity(USD)==ledger.capital());
        require(v.dailyOut(USD,block.timestamp/1 hours)==ledger.spent());
        require(t.balanceOf(address(v))==ledger.capital()+ledger.extra());
    }
    function testRotationAndNetworkGrowth() public {
        uint256 id=propose(A.Action.Configure,address(0),address(0),BIG,abi.encode(BIG));
        vm.prank(actor(2));g.approve(id);
        run(A.Action.RemoveSigner,actor(3),address(0),0,"");
        run(A.Action.AddSigner,actor(3),address(0),0,"");
        vm.expectRevert();g.execute(id);
        R r=g.directory();
        admin(address(r),abi.encodeCall(R.admitDomain,(88,123456,actor(31),TM,MT,ID)));
        lane(88,USD,0,BIG,0);lane(88,USD,1,0,1);
        vm.expectRevert();vm.prank(actor(8));e.configureRoute(88,USD,1,MAX,0,false);
    }
    function testNoRetroactivePaymentOrSilentReset() public {
        deposit(USD,100);
        lock(ID,100);
        vm.expectRevert();vm.prank(address(g));v.withdrawUSDC(1);
        pay(ID,100);
        vm.expectRevert();pay(ID,100);
        bytes memory signed=signature(e.digest(orderFor(ID,100)));
        Order memory duplicate=orderFor(ID,100);
        vm.expectRevert();e.authorize(duplicate,signed);
        require(v.books(USD).pending==100 && v.getAvailableLiquidity(USD)==0);
        delay(abi.encodeCall(E.approveRecovery,(ID,TO,100,ID)));
        vm.prank(address(g));e.approveRecovery(ID,TO,100,ID);
        t.mint(TO,100);vm.prank(TO);v.restore(ID,100,ID);
        vm.expectRevert();vm.prank(TO);v.restore(ID,100,ID);
        require(v.getAvailableLiquidity(USD)==100 && v.books(USD).earned==1);
    }
    function propose(A.Action k,address a,address b,uint256 n,bytes memory data) internal returns(uint256 id){
        vm.prank(actor(1));id=g.propose(k,a,b,n,data);
        vm.prank(actor(1));g.approve(id);
    }
    function run(A.Action k,address a,address b,uint256 n,bytes memory data) internal {
        uint256 id=propose(k,a,b,n,data);
        vm.prank(actor(2));g.approve(id);vm.warp(block.timestamp+61);g.execute(id);
    }
    function admin(address target,bytes memory data) internal {
        run(A.Action.Route,target,address(0),1,abi.encodePacked(bytes4(data)));
        run(A.Action.Call,target,address(0),0,data);
    }
    function delay(bytes memory data) internal {
        vm.prank(address(g));v.schedule(keccak256(data));vm.warp(block.timestamp+86401);
    }
    function risk(address a,uint256 n) internal {
        uint256[10] memory x=[uint256(0),0,0,n,n,n,n,n,n,n];
        delay(abi.encodeCall(E.updateRisk,(a,x)));
        vm.prank(address(g));e.updateRisk(a,x);
    }
    function lane(uint32 d,address asset,uint32 version,uint256 cap,uint8 action) internal {
        delay(abi.encodeCall(E.configureRoute,(d,asset,version,cap,action,false)));
        vm.prank(address(g));e.configureRoute(d,asset,version,cap,action,false);
    }
    function orderFor(bytes32 id,uint256 n) internal view returns(Order memory o){
        o.id=id;o.sourceTx=id;o.nonce=id;o.circleNonce=id;o.routeVersion=1;o.finality=2000;
        o.application=keccak256("app");o.operator=actor(8);o.emitter=TM;
        o.sourceChain=1;o.sourceToken=BURN;o.sourceSender=TO;o.asset=USD;o.beneficiary=TO;
        o.gross=n;o.fee=n/100;o.net=n-o.fee;o.burnAmount=n;o.deadline=block.timestamp+500;o.epoch=v.permissionEpoch();
    }
    function submitOrder(Order memory o) internal {e.authorize(o,signature(e.digest(o)));}
    function lock(bytes32 id,uint256 n) internal {
        submitOrder(orderFor(id,n));
        vm.prank(actor(8));v.lockLiquidity(USD,n,id);
    }
    function pay(bytes32 id,uint256 n) internal {
        vm.prank(actor(8));v.fulfillAndPayWithFee(USD,n,n/100,id,TO);
    }
    function word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function receiveUSD(uint256 n) internal {
        bytes memory header=abi.encodePacked(uint32(1),uint32(0),uint32(26),ID,word(TM),word(TM),word(address(v)),uint32(2000),uint32(2000));
        bytes memory burn=abi.encodePacked(uint32(1),word(BURN),word(address(v)),n,word(TO));
        bytes memory data=bytes.concat(header,burn,abi.encode(uint256(0),uint256(0),uint256(0),ID));
        vm.prank(actor(9));v.receiveCctp(ID,data,hex"01");
    }
    function deposit(address a,uint256 n) internal {
        Token(a).mint(actor(7),n);
        vm.prank(actor(7));v.deposit(a,n);
    }
    function testGrowthAndMidnight() public {
        require(g.UNLIMITED_STRUCTURAL_CAPACITY() && v.UNLIMITED_STRUCTURAL_CAPACITY());
        address a=EUR;Token(a).mint(address(g),BIG);
        run(A.Action.Register,a,address(0),2,abi.encode(uint8(6),uint256(4)));
        run(A.Action.Recognize,a,address(0),BIG,abi.encode(ID));
        uint256 partialId=propose(A.Action.Configure,a,address(0),BIG,abi.encode(BIG));
        vm.warp(block.timestamp+62);vm.expectRevert();g.execute(partialId);
        vm.expectRevert();vm.prank(actor(8));g.propose(A.Action.Configure,a,address(0),BIG,abi.encode(BIG));
        vm.warp(3 days-100);
        run(A.Action.Transfer,a,TO,2,"");
        run(A.Action.Configure,a,address(0),BIG,abi.encode(BIG));
        require(g.maximum(a)==BIG && g.rollingSpent(a)==2);
        run(A.Action.Configure,a,address(0),3,abi.encode(uint256(3)));
        uint256 id=propose(A.Action.Transfer,a,TO,2,"");
        vm.prank(actor(2));g.approve(id);vm.warp(block.timestamp+61);vm.expectRevert();g.execute(id);
        run(A.Action.Transfer,a,TO,1,"");
        require(g.rollingSpent(a)==3);
        run(A.Action.Configure,a,address(0),BIG,abi.encode(BIG));
        run(A.Action.Transfer,a,TO,BIG-3,"");
        require(g.rollingSpent(a)==BIG && Token(a).balanceOf(TO)==BIG);
    }
    function testArcScaleAndDust() public {
        vm.etch(USD,type(Shared).runtimeCode);
        v=new B(address(g));e=v.evidence();vm.prank(address(g));v.unpause();
        risk(USD,MAX);
        uint256 n=MAX/1e12;
        vm.deal(address(g),MAX);
        run(A.Action.Configure,address(0),address(0),MAX,abi.encode(MAX));
        run(A.Action.Recognize,address(0),address(0),MAX,abi.encode(ID));
        run(A.Action.FundingRoute,address(v),address(0),1,"");
        run(A.Action.Fund,address(0),address(v),n*1e12,"");
        require(v.accounted(USD)==n && v.getVaultBalance(USD)==n && g.recognized(address(0))==MAX%1e12);
    }
    function testNewAssetAndGovernedGrowth() public {
        Token a=new Token();address asset=address(a);
        bytes memory add=abi.encodeCall(B.addAsset,(asset,6,asset.codehash));
        admin(address(v),abi.encodeCall(B.schedule,(keccak256(add))));
        vm.warp(block.timestamp+86401);admin(address(v),add);
        require(v.policy(asset).enrolled && v.depositLimit(asset)==0);
        a.mint(actor(7),1);
        vm.expectRevert();vm.prank(actor(7));v.deposit(asset,1);
        uint256[10] memory x=[uint256(0),0,0,0,0,0,0,BIG,BIG-1,BIG];
        bytes memory data=abi.encodeCall(E.updateRisk,(asset,x));
        vm.expectRevert();vm.prank(actor(8));e.updateRisk(asset,x);
        admin(address(v),abi.encodeCall(B.schedule,(keccak256(data))));
        vm.warp(block.timestamp+86401);admin(address(e),data);
        deposit(asset,BIG);deposit(EUR,1);
        B.Policy memory p=v.policy(asset);
        require(p.decimals==6 && p.deposit && p.withdraw && !p.fulfill && p.enrolled);
        require(keccak256(abi.encode(x))==keccak256(abi.encode(p.limits)));
        vm.expectRevert();vm.prank(address(g));v.withdraw(asset,BIG);
        vm.prank(address(g));v.withdraw(asset,BIG-1);
        require(v.accounted(asset)==1 && v.accounted(EUR)==1);
    }
    function testMaxScopeRouteAndSettlement() public {
        risk(USD,MAX);
        lane(0,USD,1,MAX,0);lane(0,USD,2,0,1);
        bytes32 app=keccak256("app");
        delay(abi.encodeCall(E.setScope,(USD,0,app,0)));
        vm.prank(address(g));e.setScope(USD,0,app,0);
        Order memory o=orderFor(ID,BIG);o.routeVersion=2;
        bytes memory sig=signature(e.digest(o));vm.expectRevert();e.authorize(o,sig);
        for(uint8 j=0;j<3;j++){
            bytes32 k=j==0?app:j==1?bytes32(uint256(1)):word(actor(8));
            delay(abi.encodeCall(E.setScope,(USD,j,k,MAX)));
            vm.prank(address(g));e.setScope(USD,j,k,MAX);
        }
        deposit(USD,BIG);
        o=orderFor(ID,BIG);o.routeVersion=2;submitOrder(o);
        vm.prank(actor(8));v.lockLiquidity(USD,BIG,ID);
        vm.expectRevert();vm.prank(address(g));v.withdrawUSDC(1);
        pay(ID,BIG);
        vm.prank(actor(5));e.bindMessage(ID,ID);
        uint256[10] memory x=[uint256(0),0,0,1,1,1,1,1,1,1];
        delay(abi.encodeCall(E.updateRisk,(USD,x)));
        vm.expectRevert();vm.prank(address(g));e.updateRisk(USD,x);
        receiveUSD(BIG);
        require(v.outstanding(USD)==0 && v.books(USD).earned==BIG/100);
        vm.expectRevert();receiveUSD(BIG);
        require(e.exposure(keccak256(abi.encode(USD,uint8(0),app)))==0);
    }
    function testFeeMaxAndImmutableCeiling() public {
        risk(USD,MAX);
        bytes32 module=keccak256("Invoices");
        vm.prank(actor(5));bytes32 k=e.bill(USD,module,ID,ID,TO,MAX);
        require(e.receipt(k).due==MAX/50);
        delay(abi.encodeCall(B.updateGlobal,(501,86400)));
        vm.expectRevert();vm.prank(address(g));v.updateGlobal(501,86400);
        deposit(USD,MAX);
        require(v.getAvailableLiquidity(USD)==MAX);
        vm.prank(address(g));v.withdrawUSDC(MAX);
        require(v.accounted(USD)==0);
    }
    function testConcurrentMulticurrencyAndCCTPx() public {
        lane(0,EUR,0,10e6,0);lane(0,EUR,1,0,1);
        delay(abi.encodeCall(B.setFulfillment,(EUR,true)));
        vm.prank(address(g));v.setFulfillment(EUR,true);
        deposit(USD,2);deposit(EUR,10e6);
        lock(bytes32(uint256(17)),1);lock(bytes32(uint256(18)),1);
        Order memory o=orderFor(ID,10e6);
        o.asset=EUR;o.emitter=SVC;
        bytes32 tokenId;
        (o.sourceToken,tokenId,)=g.directory().assets(0,EUR);
        bytes memory body=abi.encode(ID,tokenId,EUR,o.gross);o.payloadHash=keccak256(body);
        submitOrder(o);
        vm.prank(actor(8));v.lockLiquidity(EUR,o.gross,ID);
        require(v.getAvailableLiquidity(EUR)==0 && v.getAvailableLiquidity(USD)==0);
        vm.expectRevert();vm.prank(actor(8));v.fulfillAndPayWithFee(EUR,o.gross,o.fee,ID,actor(7));
        vm.prank(actor(8));v.fulfillAndPayWithFee(EUR,o.gross,o.fee,ID,TO);
        vm.prank(actor(5));e.bindMessage(ID,ID);
        bytes memory m=abi.encodePacked(uint32(1),uint32(0),uint32(26),ID,word(SVC),word(SVC),word(address(v)),uint32(2000),uint32(2000),body);
        vm.prank(actor(9));v.receiveCctp(ID,m,hex"07");
        require(v.outstanding(EUR)==0 && v.books(USD).locked==2);
        pay(bytes32(uint256(18)),1);pay(bytes32(uint256(17)),1);
        require(v.books(USD).pending==2);
    }
    function testKnownCancelledCircleReceiptGap() public {
        deposit(USD,100);
        lock(ID,100);
        vm.prank(actor(5));v.unlockLiquidity(USD,100,ID);
        vm.expectRevert();vm.prank(actor(5));e.bindMessage(ID,ID);
        vm.expectRevert();receiveUSD(100);
        require(v.intentState(ID)==B.State.Failed && v.accounted(USD)==100);
    }
    function testKnownClosedAssetSurplusGap() public {
        deposit(USD,100);lock(ID,100);pay(ID,100);
        vm.prank(actor(5));e.bindMessage(ID,ID);
        delay(abi.encodeCall(E.approveRecovery,(ID,TO,100,ID)));
        vm.prank(address(g));e.approveRecovery(ID,TO,100,ID);
        t.mint(TO,100);vm.prank(TO);v.restore(ID,100,ID);
        delay(abi.encodeCall(B.closeAsset,(USD)));
        vm.prank(address(g));v.closeAsset(USD);
        receiveUSD(100);
        require(v.surplus(USD)==100);
        delay(abi.encodeCall(B.reconcile,(USD,100,true)));
        vm.expectRevert();vm.prank(address(g));v.reconcile(USD,100,true);
    }
    function testFuzzGrowth(uint256 amount) public {
        if(amount==0)return;
        risk(USD,amount);
        deposit(USD,amount);
        require(v.getAvailableLiquidity(USD)==amount);
        vm.prank(address(g));v.withdrawUSDC(amount);
        require(v.accounted(USD)==0);
    }
}


// Stateful model of authorized balances, unsolicited transfers, and repeated risk changes.
// All actors here are local test accounts. Each risk update waits through the real delay.
contract Ledger {
    Vm constant vm=Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    B immutable v;
    E immutable e;
    Token immutable t;
    address immutable who;
    address immutable owner;
    uint256 public capital;
    uint256 public extra;
    uint256 public budget=100e6;
    uint256 public spent;
    constructor(B vault,Token token,address depositor){
        v=vault;e=vault.evidence();t=token;who=depositor;owner=vault.owner();
    }
    function supply(uint192 seed,bool direct) public {
        uint256 n=1+uint256(seed)%budget;
        if(direct){
            t.mint(address(v),n);
            extra+=n;
        }else{
            t.mint(who,n);vm.prank(who);v.depositUSDC(n);
            capital+=n;
        }
    }
    function withdraw(uint192 seed) public {
        if(capital==0||spent==budget)return;
        uint256 n=1+uint256(seed)%(budget-spent);
        if(n>capital)n=capital;
        vm.prank(owner);v.withdrawUSDC(n);
        capital-=n;spent+=n;
    }
    function change(uint192 seed) public {
        uint256 n=uint256(seed)+1;
        uint256[10] memory x=[uint256(0),0,0,n,n,n,n,n,n,n];
        vm.prank(owner);v.schedule(keccak256(abi.encodeCall(E.updateRisk,(address(t),x))));
        vm.warp(block.timestamp+26 hours);
        vm.prank(owner);e.updateRisk(address(t),x);
        budget=n;spent=0;
    }
}
