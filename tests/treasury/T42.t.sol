// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {Token, BTC, Messenger, MockService, Shared, Signing, Vm, SVC} from "./T1.t.sol";
import {WideTreasury as A,TreasuryRouteRegistry as R} from "./WideA.sol";
import {WideVault as B,TreasuryEvidence as E,Order} from "./WideB.sol";

// Different executable behavior. A successor guardian can permanently
// revoke one ingress permission until a new multisig vote.
contract Successor is A {
    function stopSource(address source) external {
        require(msg.sender==guardian && depositSource[source]);
        depositSource[source]=false;
        ++epoch;
    }
}

contract VariableDecimals {
    uint8 public decimals=6;
    function change() external { decimals=18; }
    function balanceOf(address) external pure returns(uint256){return 0;}
}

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
        require(v.quarantine(USD)==ledger.extra());
    }

    // No broadcast. The synthetic proof includes a canonical destination event,
    // a finalized block and a report committing to independent receipt inspection.
    function _certificate(bytes memory m,bytes32 eventTx,uint256 lifetime) internal returns(bytes memory){
        R directory=g.directory();
        vm.prank(address(e));
        (,bytes32 pin)=directory.historical(ID,m,address(v));
        bytes memory prefix=abi.encode(eventTx,uint256(3),keccak256("block"),ID,block.timestamp+lifetime);
        bytes32 d=keccak256(abi.encode(e.separator(),address(e),v.permissionEpoch()+1,e.order(ID),keccak256(m),pin,keccak256(prefix)));
        delay(abi.encodeCall(E.review,(d,ID)));
        vm.prank(address(g));e.review(d,ID);
        return bytes.concat(prefix,signature(d));
    }
    function _receipt(bytes memory m,bytes memory cert) internal {
        vm.prank(actor(9));e.recoverMint(ID,m,cert);
    }

    function testOrphanConsumedBeforeRegistration() public {
        Order memory o=orderFor(ID,100);
        Messenger(MT).mark(ID,1);
        bytes memory sig=signature(e.digest(o));
        vm.expectRevert();e.authorize(o,sig);
        o.operator=address(0);o.fee=0;o.net=100;
        sig=signature(e.digest(o));
        vm.expectRevert();e.recoverOrder(o,sig);
        _reviewRecovery(o);
        e.recoverOrder(o,signature(e.digest(o)));
        require(v.intentState(ID)==B.State.Failed);
        lane(0,USD,1,0,4);
        bytes memory header=abi.encodePacked(uint32(1),uint32(0),uint32(26),ID,word(TM),word(TM),bytes32(0),uint32(2000),uint32(2000));
        bytes memory m=bytes.concat(header,abi.encodePacked(uint32(1),word(BURN),word(address(v)),uint256(100),word(TO)),abi.encode(uint256(0),uint256(0),uint256(1),ID));
        bytes memory cert=_certificate(m,ID,3 days);
        t.mint(address(v),100);
        _receipt(m,cert);
        require(v.getAvailableLiquidity(USD)==0 && v.refundable(ID)==100);
        vm.expectRevert();_receipt(m,cert);
        v.claimCancelled(ID,100);
        require(t.balanceOf(TO)==100);
        vm.expectRevert();v.claimCancelled(ID,1);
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
    function testCancelledCircleReceiptEscrow() public {
        deposit(USD,100);
        lock(ID,100);
        vm.prank(actor(5));v.unlockLiquidity(USD,100,ID);
        vm.expectRevert();receiveUSD(100);
        require(v.intentState(ID)==B.State.Failed && v.accounted(USD)==100);
        vm.prank(actor(5));e.bindMessage(ID,ID);
        receiveUSD(100);
        require(v.accounted(USD)==200 && v.refundable(ID)==100 && v.escrowed(USD)==100);
        require(v.getAvailableLiquidity(USD)==100 && v.books(USD).earned==0);
        vm.expectRevert();receiveUSD(100);
        vm.expectRevert();pay(ID,100);
        vm.expectRevert();vm.prank(address(g));v.withdrawUSDC(101);
        v.claimCancelled(ID,40);
        vm.expectRevert();v.claimCancelled(ID,61);
        v.claimCancelled(ID,60);
        require(v.intentState(ID)==B.State.Failed && t.balanceOf(TO)==100 && v.escrowed(USD)==0 && v.accounted(USD)==100);
        vm.expectRevert();v.claimCancelled(ID,1);
    }
    // Destination coordinates must not change with accounting purpose.
    function _permit(address asset,uint256 amount,bytes32 txRef) internal returns(bytes memory proof) {
        bytes memory prefix=abi.encode(txRef,uint256(3),keccak256("block"),ID,block.timestamp+5 days);
        bytes32 subject=keccak256(abi.encode(e.separator(),address(e),v.permissionEpoch()+1,
            E.attestCredit.selector,asset,amount,keccak256(prefix)));
        delay(abi.encodeCall(E.review,(subject,ID)));
        vm.prank(address(g));e.review(subject,ID);
        proof=bytes.concat(prefix,signature(subject));
    }
    function _certify(address asset,uint256 n,bytes32 txRef) internal {
        bytes memory proof=_permit(asset,n,txRef);
        vm.prank(actor(9));e.attestCredit(asset,n,proof);
    }
    function testCreditQuarantineDuringRecoveryStop() public {
        t.mint(address(v),5);
        _certify(USD,5,ID);
        vm.prank(actor(6));v.setStop(8,true);
        vm.prank(address(g));v.setStop(8,false);
        delay(abi.encodeCall(B.reconcile,(USD,5,false)));
        vm.prank(address(g));vm.expectRevert();v.reconcile(USD,5,false);
        require(v.getAvailableLiquidity(USD)==0 && v.quarantine(USD)==5);
        _certify(USD,5,ID);
        delay(abi.encodeCall(B.reconcile,(USD,5,false)));
        vm.prank(address(g));v.reconcile(USD,5,false);
        require(v.getAvailableLiquidity(USD)==5 && v.books(USD).earned==0);
    }
    function testClosedAssetSurplusRecovery() public {
        deposit(USD,100);lock(ID,100);pay(ID,100);
        vm.prank(actor(5));e.bindMessage(ID,ID);
        delay(abi.encodeCall(E.approveRecovery,(ID,TO,100,ID)));
        vm.prank(address(g));e.approveRecovery(ID,TO,100,ID);
        t.mint(TO,100);vm.prank(TO);v.restore(ID,100,ID);
        delay(abi.encodeCall(B.closeAsset,(USD)));
        vm.prank(address(g));v.closeAsset(USD);
        receiveUSD(100);
        require(v.surplus(USD)==100);
        vm.expectRevert();vm.prank(address(g));v.reconcile(USD,100,true);
        delay(abi.encodeCall(B.reconcile,(USD,100,true)));
        vm.prank(address(g));v.reconcile(USD,100,true);
        require(v.surplus(USD)==0 && v.books(USD).pending==0 && v.books(USD).earned==1);
        t.mint(address(v),3);
        _certify(USD,3,keccak256("direct"));
        delay(abi.encodeCall(B.reconcile,(USD,3,false)));
        vm.prank(address(g));v.reconcile(USD,3,false);
        vm.prank(address(g));v.withdrawUSDC(103);
        require(v.accounted(USD)==101);
        vm.expectRevert();vm.prank(actor(7));v.depositUSDC(1);
    }
    function testCancelledCCTPxAfterIsolationAndClosure() public {
        lane(0,EUR,0,10e6,0);lane(0,EUR,1,0,1);
        delay(abi.encodeCall(B.setFulfillment,(EUR,true)));
        vm.prank(address(g));v.setFulfillment(EUR,true);
        Order memory o=orderFor(ID,10e6);
        o.asset=EUR;o.emitter=SVC;
        bytes32 tokenId;
        (o.sourceToken,tokenId,)=g.directory().assets(0,EUR);
        bytes memory body=abi.encode(ID,tokenId,EUR,o.gross);o.payloadHash=keccak256(body);
        submitOrder(o);
        vm.prank(actor(5));v.unlockLiquidity(EUR,o.gross,ID);
        vm.prank(actor(5));e.bindMessage(ID,ID);
        bytes memory m=abi.encodePacked(uint32(1),uint32(0),uint32(26),ID,word(SVC),word(SVC),word(address(v)),uint32(2000),uint32(2000),body);
        lane(0,EUR,1,0,3);lane(0,EUR,1,0,4);
        vm.expectRevert();vm.prank(actor(9));v.receiveCctp(ID,m,hex"07");
        lane(0,EUR,1,0,5);
        delay(abi.encodeCall(B.closeAsset,(EUR)));
        vm.prank(address(g));v.closeAsset(EUR);
        vm.expectRevert();vm.prank(actor(9));v.receiveCctp(ID,m,hex"08");
        vm.prank(actor(9));v.receiveCctp(ID,m,hex"07");
        require(v.surplus(EUR)==0 && v.escrowed(EUR)==10e6 && v.refundable(ID)==10e6);
        delay(abi.encodeCall(B.reconcile,(EUR,10e6,false)));
        vm.expectRevert();vm.prank(address(g));v.reconcile(EUR,10e6,false);
        v.claimCancelled(ID,10e6);
        require(Token(EUR).balanceOf(TO)==10e6 && v.accounted(EUR)==0);
        vm.expectRevert();vm.prank(actor(9));v.receiveCctp(ID,m,hex"07");
    }
    function testExpiredAfterBurn() public {
        submitOrder(orderFor(ID,100));vm.warp(block.timestamp+501);
        v.unlockLiquidity(USD,100,ID);
        vm.prank(actor(5));e.bindMessage(ID,ID);
        vm.prank(actor(6));v.setStop(8,true);
        vm.expectRevert();receiveUSD(100);
        require(!e.usedNonce(ID));
        vm.prank(address(g));v.setStop(8,false);
        receiveUSD(100);
        require(v.getAvailableLiquidity(USD)==0);
        vm.prank(actor(6));v.setStop(4,true);
        vm.expectRevert();v.claimCancelled(ID,100);
        vm.prank(address(g));v.unpause();
        vm.expectRevert();v.claimCancelled(ID,100);
        vm.prank(address(g));v.setStop(4,false);
        v.claimCancelled(ID,100);
        require(v.outstanding(USD)==0 && t.balanceOf(TO)==100 && v.accounted(USD)==0);
    }
    function denied(A.Action k,address a,bytes memory data) internal {
        uint256 id=propose(k,a,address(0),0,data);
        vm.prank(actor(2));g.approve(id);vm.warp(block.timestamp+61);
        vm.expectRevert();g.execute(id);
    }
    function testRosterBothDirections() public {
        admin(address(g.directory()),abi.encodeCall(R.bindVault,(address(v))));
        denied(A.Action.AddSigner,actor(8),"");
        denied(A.Action.AddSigner,vm.addr(0xb001),"");
        run(A.Action.Route,address(v),address(0),1,abi.encodePacked(B.addOperator.selector));
        denied(A.Action.Call,address(v),abi.encodeCall(B.addOperator,(actor(1))));
        require(!v.operators(actor(1)) && !g.signer(actor(8)));
    }
    function sourceCall(uint32 prev,uint256 cap) internal pure returns(bytes memory){
        return abi.encodeCall(R.configureSource,(123456,EUR,keccak256("app"),keccak256("Turbo Bridge"),actor(31+prev),actor(32),cap,ID,prev));
    }
    function funded(bytes32 id,bytes32 commitment) internal view returns(Order memory o){
        o=orderFor(id,100);
        o.asset=EUR;o.sourceChain=123456;o.routeVersion=0;o.finality=0;
        o.emitter=actor(31);o.sourceToken=actor(32);o.payloadHash=commitment;o.circleNonce=0;o.burnAmount=0;
    }
    function rejected(Order memory o) internal {
        bytes memory sig=signature(e.digest(o));
        vm.expectRevert();e.authorize(o,sig);
    }
    function testSourceGovernance() public {
        R r=g.directory();
        admin(address(r),abi.encodeCall(R.bindVault,(address(v))));
        delay(abi.encodeCall(B.setFulfillment,(EUR,true)));
        vm.prank(address(g));v.setFulfillment(EUR,true);
        bytes32 k=keccak256(abi.encode(uint256(123456),EUR,keccak256("app")));
        rejected(funded(ID,0));
        admin(address(r),sourceCall(0,100));
        (,,,,,bytes32 commitment)=r.sources(k,1);
        Order memory o=funded(ID,commitment);
        o.asset=USD;rejected(o);
        o=funded(ID,commitment);o.application=ID;rejected(o);
        o=funded(ID,commitment);o.sourceToken=actor(33);rejected(o);
        deposit(EUR,100);
        submitOrder(funded(ID,commitment));
        vm.prank(actor(8));v.lockLiquidity(EUR,100,ID);
        bytes32 another=bytes32(uint256(101));
        rejected(funded(another,commitment));
        vm.prank(actor(6));r.suspendSource(k,ID);
        denied(A.Action.Call,address(r),sourceCall(1,BIG));
        require(r.sourceExposure(k)==100 && r.suspended(k));
        run(A.Action.Call,address(r),address(0),0,sourceCall(2,0));
        rejected(funded(another,commitment));
        vm.prank(actor(8));v.fulfillAndPayWithFee(EUR,100,1,ID,TO);
        Token(EUR).mint(actor(9),100);
        vm.prank(actor(9));v.settleLiquidity(EUR,100,ID);
        require(r.sourceExposure(k)==0 && v.books(EUR).earned==1);
        run(A.Action.Call,address(r),address(0),0,sourceCall(3,BIG));
        rejected(funded(another,commitment));
        (,,,,,commitment)=r.sources(k,4);
        o=funded(another,commitment);o.emitter=actor(34);
        submitOrder(o);
        require(r.sourceExposure(k)==100);
    }
    function testConsumedNonceCorrectionAndRetry() public {
        Order memory o=orphan();
        e.recoverOrder(o,signature(e.digest(o)));
        vm.prank(actor(5));e.bindMessage(ID,ID);
        bytes32 next=keccak256("replacement");
        delay(abi.encodeCall(E.correctBinding,(ID,ID,next)));
        Messenger(MT).mark(next,1);
        vm.expectRevert();vm.prank(address(g));e.correctBinding(ID,ID,next);
        Messenger(MT).mark(next,0);Messenger(MT).mark(ID,1);
        vm.expectRevert();vm.prank(address(g));e.correctBinding(ID,ID,next);
        require(e.expected(ID)==ID && e.assigned(next)==0);
        Messenger(MT).mark(ID,0);
        vm.prank(address(g));e.correctBinding(ID,ID,next);
        require(e.expected(ID)==next && e.assigned(ID)==ID);
    }
    function testGloballyConsumedBinding() public {
        Order memory o=orphan();
        e.recoverOrder(o,signature(e.digest(o)));
        Messenger(MT).mark(ID,1);
        vm.expectRevert();vm.prank(actor(5));e.bindMessage(ID,ID);
        require(e.expected(ID)==0);
    }
    function testStalePolicyOnIncident() public {
        bytes32 change=keccak256(abi.encodeCall(B.updateGlobal,(100,3600)));
        vm.prank(address(g));v.schedule(change);
        vm.prank(actor(6));v.setStop(0,true);
        vm.warp(block.timestamp+86401);
        vm.expectRevert();vm.prank(address(g));v.updateGlobal(100,3600);
    }
    function testBroadPauseWinsOverIndividualResume() public {
        vm.prank(actor(6));v.pause();
        vm.prank(address(g));v.setStop(2,false);
        require(v.broadPause() && v.stops()&63==63);
    }
    function testThirdPartyOrphanNeedsIndependentReview() public {
        Order memory o=orphan();o.beneficiary=actor(8);
        bytes memory sig=signature(e.digest(o));
        vm.expectRevert();e.recoverOrder(o,sig);
        require(v.intentState(ID)==B.State.None);
    }

    function testDelayedApplicationPolicy() public {
        bytes32 app=keccak256("app");
        bytes32 service=keccak256("Invoices");
        bytes memory change=abi.encodeCall(E.setAppFee,(USD,service,app,17,true));
        vm.expectRevert();vm.prank(address(g));e.setAppFee(USD,service,app,17,true);
        delay(change);
        vm.prank(address(g));e.setAppFee(USD,service,app,17,true);
        require(e.quoteFee(USD,service,app,10001)==17 && e.quoteFee(USD,service,ID,10001)==v.feeBps(USD,service));
        vm.prank(actor(5));bytes32 bill=e.bill(USD,service,app,ID,TO,10001);
        delay(abi.encodeCall(E.setAppFee,(USD,service,app,501,true)));
        vm.expectRevert();vm.prank(address(g));e.setAppFee(USD,service,app,501,true);
        delay(abi.encodeCall(E.setAppFee,(USD,service,app,0,true)));
        vm.prank(address(g));e.setAppFee(USD,service,app,0,true);
        require(e.receipt(bill).due==17 && e.quoteFee(USD,service,app,10001)==0);
    }
    function testHandoverPinsDifferentRuntimeAndPreservesEscrow() public {_migrate(false);}
    function testDifferentPolicyHandoverAndDepositRevocation() public {
        _migrate(true);
        run(A.Action.DepositSource,actor(31),address(0),1,"");
        vm.expectRevert();Successor(payable(address(g))).stopSource(actor(31));
        vm.prank(actor(4));Successor(payable(address(g))).stopSource(actor(31));
        require(!g.depositSource(actor(31)));
    }
    function _migrate(bool changed) private {
        R r=g.directory();
        admin(address(r),abi.encodeCall(R.bindVault,(address(v))));
        Order memory o=orphan();
        e.recoverOrder(o,signature(e.digest(o)));
        vm.prank(actor(5));e.bindMessage(ID,ID);
        receiveUSD(100);
        vm.prank(actor(6));v.pause();
        A successor=changed?A(new Successor()):new A();
        address next=address(successor);
        bytes memory code=next.code;
        code[code.length-16]^=bytes1(uint8(1)); // Distinct build metadata, identical behavior.
        if(!changed)vm.etch(next,code);
        require(next.codehash!=address(g).codehash);
        vm.expectRevert();vm.prank(address(g));v.transferOwnership(next);
        bytes32 key=keccak256(abi.encode("handover",block.chainid,address(v),address(g),next,next.codehash,v.permissionEpoch()+1,successor.governanceProfile()));
        delay(abi.encodeCall(E.review,(key,ID)));
        admin(address(e),abi.encodeCall(E.review,(key,ID)));
        vm.expectRevert();vm.prank(address(g));v.transferOwnership(next);
        bytes32 digest=r.endorsement(next);
        bytes memory weak=signOne(0xa11ce,digest);
        vm.expectRevert();r.endorse(next,weak);
        r.endorse(next,signature(digest));
        admin(address(v),abi.encodeCall(B.transferOwnership,(next)));
        A prior=g;g=successor;
        admin(address(v),abi.encodeCall(B.acceptOwnership,()));
        require(r.governor()==next && v.owner()==next && e.reviews(key)==0);
        vm.expectRevert();vm.prank(address(prior));v.unpause();
        admin(address(v),abi.encodeCall(B.unpause,()));
        v.claimCancelled(ID,100);
        require(t.balanceOf(TO)==100 && v.escrowed(USD)==0);
        vm.expectRevert();v.claimCancelled(ID,1);
    }
    function testIncidentCancelsPendingSuccessor() public {
        R r=g.directory();admin(address(r),abi.encodeCall(R.bindVault,(address(v))));
        A successor=new A();
        vm.prank(address(g));v.transferOwnership(address(successor));
        vm.prank(actor(6));v.pause();
        vm.expectRevert();vm.prank(address(successor));v.acceptOwnership();
        require(v.owner()==address(g)&&r.governor()==address(g));
    }
    // A scoped funded source existed before Circle was enabled for the same pair.
    function _overlap(uint8 action) internal returns(Order memory o){
        R r=g.directory();
        admin(address(r),abi.encodeCall(R.bindVault,(address(v))));
        admin(address(r),abi.encodeCall(R.configureSource,(1,EUR,keccak256("app"),keccak256("Turbo Bridge"),actor(31),actor(32),100,ID,0)));
        bytes32 k=keccak256(abi.encode(uint256(1),EUR,keccak256("app")));
        (,,,,,bytes32 commitment)=r.sources(k,1);
        lane(0,EUR,0,10e6,0);
        lane(0,EUR,1,0,1);
        if(action>1)lane(0,EUR,1,0,action);
        o=funded(ID,commitment);o.sourceChain=1;
        o.operator=address(0);o.net=100;o.fee=0;
    }
    function _reviewRecovery(Order memory o) internal {
        o.epoch=v.permissionEpoch()+1;
        o.deadline=block.timestamp+87000;
        bytes32 d=e.digest(o);
        delay(abi.encodeCall(E.review,(d,ID)));
        vm.prank(address(g));e.review(d,ID);
    }
    function testFuzzHistoricalLaneConflict(uint8 state,uint8 amount) public {
        uint8 action=1+state%4;
        Order memory o=_overlap(action);
        bytes memory sig=signature(e.digest(o));
        vm.expectRevert();e.recoverOrder(o,sig);
        _reviewRecovery(o);
        sig=signature(e.digest(o));e.recoverOrder(o,sig);
        require(v.intentState(ID)==B.State.Failed && v.refundable(ID)==0);
        vm.expectRevert();vm.prank(actor(8));v.lockLiquidity(EUR,100,ID);
        vm.expectRevert();v.claimCancelled(ID,1);
        uint256 first=1+amount%99;
        Token(EUR).mint(actor(9),100);
        vm.prank(actor(9));v.settleLiquidity(EUR,first,ID);
        require(v.escrowed(EUR)==first && v.getAvailableLiquidity(EUR)==0);
        vm.prank(actor(9));v.settleLiquidity(EUR,100-first,ID);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(EUR,1,ID);
        v.claimCancelled(ID,100);
        require(Token(EUR).balanceOf(TO)==100 && v.books(EUR).earned==0);
        (,uint32 version,uint8 status,uint256 gross)=g.directory().route(address(e),0,EUR,1);
        require(version==1 && status==action && gross==0);
        vm.expectRevert();e.recoverOrder(o,sig);
    }
    function testRejectRetroactiveFundedPolicy() public {
        Order memory o=_overlap(3);
        R r=g.directory();
        admin(address(r),abi.encodeCall(R.configureSource,(1,EUR,keccak256("app"),keccak256("Turbo Bridge"),actor(31),actor(32),100,ID,1)));
        bytes32 k=keccak256(abi.encode(uint256(1),EUR,keccak256("app")));
        (,,,,,o.payloadHash)=r.sources(k,2);
        _reviewRecovery(o);
        bytes memory sig=signature(e.digest(o));
        vm.expectRevert();e.recoverOrder(o,sig);
        require(v.refundable(ID)==0 && !e.consumed(keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex))));
    }
    function testRejectWeakerQuorumOnMigration() public {
        R r=g.directory();admin(address(r),abi.encodeCall(R.bindVault,(address(v))));
        A next=new A();
        vm.prank(actor(6));v.pause();
        run(A.Action.Threshold,address(0),address(0),3,"");
        vm.expectRevert();vm.prank(address(g));v.transferOwnership(address(next));
        require(v.owner()==address(g) && r.governor()==address(g));
    }
    function testHistoricSourceReviewAndFundedEscrow() public {
        R r=g.directory();admin(address(r),abi.encodeCall(R.bindVault,(address(v))));
        admin(address(r),sourceCall(0,100));
        bytes32 k=keccak256(abi.encode(uint256(123456),EUR,keccak256("app")));
        (,,,,,bytes32 commitment)=r.sources(k,1);
        vm.prank(actor(6));r.suspendSource(k,ID);
        vm.prank(actor(6));v.setStop(0,true);
        Order memory o=funded(ID,commitment);
        o.operator=address(0);o.net=100;o.fee=0;
        bytes memory sig=signature(e.digest(o));
        vm.expectRevert();e.recoverOrder(o,sig);
        run(A.Action.Call,address(r),address(0),0,sourceCall(2,100));
        o.epoch=v.permissionEpoch()+1;o.deadline=block.timestamp+87000;
        bytes32 d=e.digest(o);
        delay(abi.encodeCall(E.review,(d,ID)));
        vm.prank(address(g));e.review(d,ID);
        o.emitter=actor(32);
        sig=signature(e.digest(o));vm.expectRevert();e.recoverOrder(o,sig);
        o.emitter=actor(31);sig=signature(e.digest(o));
        e.recoverOrder(o,sig);
        require(e.reviews(d)==0 && r.sourceExposure(k)==0 && v.intentState(ID)==B.State.Failed);
        vm.expectRevert();e.recoverOrder(o,sig);
        Token(EUR).mint(actor(9),100);
        vm.prank(actor(9));v.settleLiquidity(EUR,100,ID);
        require(v.getAvailableLiquidity(EUR)==0 && v.escrowed(EUR)==100);
        v.claimCancelled(ID,100);
        require(Token(EUR).balanceOf(TO)==100 && v.books(EUR).earned==0);
        vm.expectRevert();v.claimCancelled(ID,1);
    }
    function testSelectiveStopInsideGeneralFreezeInvalidatesSchedule() public {
        vm.prank(actor(6));v.pause();
        vm.prank(address(g));v.schedule(keccak256(abi.encodeCall(B.updateGlobal,(100,3600))));
        vm.prank(actor(6));v.setStop(1,true);
        vm.warp(block.timestamp+86401);
        vm.prank(address(g));v.unpause();
        require(v.stops()==2);
        vm.expectRevert();vm.prank(address(g));v.updateGlobal(100,3600);
    }
    function testRouteFeeAndAliasCollision() public {
        Order memory o=orderFor(ID,10000);
        bytes32 service=keccak256(abi.encode(keccak256("Turbo Bridge"),o.sourceChain,o.source,o.routeVersion,o.emitter));
        delay(abi.encodeCall(E.setAppFee,(USD,service,o.application,44,true)));
        vm.prank(address(g));e.setAppFee(USD,service,o.application,44,true);
        o=orderFor(ID,10000);rejected(o);
        o.fee=44;o.net=9956;submitOrder(o);
        bytes32 root=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        vm.expectRevert();vm.prank(actor(5));e.bill(USD,keccak256("Invoices"),ID,root,TO,10000);
        vm.prank(actor(5));e.bill(USD,keccak256("Invoices"),ID,ID,TO,10000);
        vm.expectRevert();vm.prank(actor(5));e.bill(EUR,keccak256("Payment Links"),keccak256("other"),ID,TO,10000);
    }
    function testFuzzServiceLeg(uint64 index) public {
        bytes32 leg=keccak256(abi.encode(ID,index));
        bytes32 next=keccak256(abi.encode(ID,uint256(index)+1));
        vm.prank(actor(5));e.bill(USD,keccak256("Invoices"),ID,leg,TO,10000);
        vm.expectRevert();vm.prank(actor(5));e.bill(USD,keccak256("Invoices"),bytes32(uint256(1)),leg,TO,10000);
        vm.prank(actor(5));e.bill(USD,keccak256("Invoices"),ID,next,TO,10000);
    }
    function testSameCodePrecisionDriftIsRejected() public {
        VariableDecimals d=new VariableDecimals();
        address asset=address(d);
        delay(abi.encodeCall(B.addAsset,(asset,6,asset.codehash)));
        vm.prank(address(g));v.addAsset(asset,6,asset.codehash);
        require(v.getVaultBalance(asset)==0);
        d.change();
        vm.expectRevert();v.getVaultBalance(asset);
        vm.expectRevert();v.getAvailableLiquidity(asset);
    }
    function testFuzzFeeBound(uint256 gross) public view {
        uint256 quote=e.quoteFee(USD,v.TURBO(),ID,gross);
        require(quote==gross/100);
    }
    function orphan() internal view returns(Order memory o){
        o=orderFor(ID,100);o.operator=address(0);o.fee=0;o.net=o.gross;
    }
    function testRecoveryOnlyAfterRetirement() public {
        lane(0,USD,1,0,4);
        delay(abi.encodeCall(B.closeAsset,(USD)));
        vm.prank(address(g));v.closeAsset(USD);
        vm.prank(actor(6));v.pause();
        Order memory o=orphan();
        bytes memory sig=signature(e.digest(o));
        vm.expectRevert();e.authorize(o,sig);
        bytes memory weak=signOne(0xa11ce,e.digest(o));vm.expectRevert();e.recoverOrder(o,weak);
        o.beneficiary=actor(8);
        vm.expectRevert();e.recoverOrder(o,sig);
        o.beneficiary=TO;
        e.recoverOrder(o,sig);
        require(v.outstanding(USD)==0 && v.accounted(USD)==0 && v.intentState(ID)==B.State.Failed);
        vm.expectRevert();e.recoverOrder(o,sig);
        vm.prank(actor(5));e.bindMessage(ID,ID);
        receiveUSD(100);
        require(v.getAvailableLiquidity(USD)==0 && v.refundable(ID)==100);
        vm.expectRevert();v.claimCancelled(ID,1);
        vm.prank(address(g));v.unpause();
        vm.expectRevert();vm.prank(address(g));v.withdrawUSDC(1);
        v.claimCancelled(ID,100);
        require(t.balanceOf(TO)==100 && v.books(USD).earned==0);
    }
    function testRecoveryIsolationAndCorrection() public {
        bytes32 wrong=keccak256("stale");
        Order memory o=orphan();o.circleNonce=wrong;
        e.recoverOrder(o,signature(e.digest(o)));
        vm.prank(actor(5));e.bindMessage(ID,wrong);
        vm.expectRevert();receiveUSD(100);
        vm.expectRevert();vm.prank(actor(5));e.correctBinding(ID,wrong,ID);
        delay(abi.encodeCall(E.correctBinding,(ID,wrong,ID)));
        vm.prank(address(g));e.correctBinding(ID,wrong,ID);
        require(e.reservedNonce(wrong)==ID);
        vm.prank(actor(6));e.configureRoute(0,USD,1,0,3,false);
        vm.expectRevert();receiveUSD(100);
        require(!e.usedNonce(ID));
        lane(0,USD,1,0,1);receiveUSD(100);
        vm.expectRevert();receiveUSD(100);
        require(v.refundable(ID)==100);
    }
    function testResidualBudgetsNeverReopen() public {
        delay(abi.encodeCall(B.closeAsset,(USD)));vm.prank(address(g));v.closeAsset(USD);
        uint256[10] memory x=v.policy(USD).limits;
        x[7]=BIG;x[8]=BIG;x[9]=BIG;
        delay(abi.encodeCall(E.updateRisk,(USD,x)));vm.prank(address(g));e.updateRisk(USD,x);
        t.mint(address(v),BIG);
        _certify(USD,BIG,keccak256("direct"));
        delay(abi.encodeCall(B.reconcile,(USD,BIG,false)));
        vm.prank(address(g));v.reconcile(USD,BIG,false);
        vm.prank(address(g));v.withdraw(USD,BIG);
        require(v.closed(USD) && v.depositLimit(USD)==0 && v.accounted(USD)==0);
        x[3]++;
        delay(abi.encodeCall(E.updateRisk,(USD,x)));vm.expectRevert();vm.prank(address(g));e.updateRisk(USD,x);
        rejected(orderFor(ID,100));
    }
    function testFuzzFundedOrphan(uint32 seed) public {
        R r=g.directory();admin(address(r),abi.encodeCall(R.bindVault,(address(v))));
        admin(address(r),sourceCall(0,1));
        bytes32 k=keccak256(abi.encode(uint256(123456),EUR,keccak256("app")));
        (,,,,,bytes32 commitment)=r.sources(k,1);
        Order memory o=funded(ID,commitment);o.operator=address(0);o.net=100;o.fee=0;
        e.recoverOrder(o,signature(e.digest(o)));
        Token(EUR).mint(actor(9),101);
        uint256 n=1+seed%99;
        vm.prank(actor(9));v.settleLiquidity(EUR,n,ID);
        v.claimCancelled(ID,n);
        vm.expectRevert();vm.prank(actor(9));v.settleLiquidity(EUR,101-n,ID);
        vm.prank(actor(9));v.settleLiquidity(EUR,100-n,ID);
        require(v.refundable(ID)==100-n && v.getAvailableLiquidity(EUR)==0 && r.sourceExposure(k)==0);
        v.claimCancelled(ID,100-n);
        require(Token(EUR).balanceOf(TO)==100 && v.accounted(EUR)==0);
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
