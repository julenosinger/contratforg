// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "../src/portable/MixedBook.sol" as Mixed;

interface BookVm {
    function prank(address) external;
    function expectRevert(bytes calldata) external;
    function expectRevert() external;
    function warp(uint256) external;
}
contract BookToken {
    uint8 public immutable decimals;
    mapping(address => uint256) public balanceOf;
    bool public taxed;
    address public callback;
    bool public blocked;
    function enableHook(address target) external { callback=target; }
    constructor(uint8 d) { decimals = d; }
    function tax() external { taxed = true; }
    function mint(address to, uint256 amount) external { balanceOf[to] += amount; }
    function transfer(address to, uint256 amount) external returns (bool) {
        return transferFrom(msg.sender,to,amount);
    }
    function transferFrom(address from,address to,uint256 amount) public returns (bool) {
        if(callback != address(0)) {
            (bool ok,bytes memory err) = callback.call(abi.encodeWithSignature("cancelOrder(uint256)",0));
            blocked = !ok && keccak256(err)==keccak256(abi.encodeWithSignature("Error(string)","reentrant call"));
        }
        balanceOf[from] -= amount;
        balanceOf[to] += taxed ? amount - 1 : amount;
        return true;
    }
}
contract MixedBookTest {
    BookVm constant vm=BookVm(address(uint160(uint256(keccak256("hevm cheat code")))));
    address constant maker=address(123);
    address constant taker=address(456);
    BookToken a;
    BookToken b;
    Mixed.ArcSwapAMM book;
    function setUp() public {
        a=new BookToken(18);
        b=new BookToken(6);
        book=new Mixed.ArcSwapAMM(address(a),address(b));
        a.mint(maker,10 ether);
        b.mint(taker,500e6);
        vm.prank(maker);
        book.createOrder(2 ether,50e6);
    }
    function testPartialAndRefund() public {
        (uint gross,uint fee,uint net)=book.quoteFill(0,0.5 ether);
        require(gross==25e6 && fee==75000 && net==24925000);
        vm.prank(taker);
        book.fillOrder(0,0.5 ether,gross,block.timestamp);
        require(b.balanceOf(maker)==net && b.balanceOf(address(this))==fee);
        require(a.balanceOf(taker)==0.5 ether && b.balanceOf(taker)==475e6);
        vm.prank(maker);
        book.cancelOrder(0);
        require(a.balanceOf(maker)==9.5 ether);
        vm.expectRevert(bytes("invalid fill"));
        book.quoteFill(0,1 ether);
    }
    function testReversePair() public {
        Mixed.ArcSwapAMM reverse=new Mixed.ArcSwapAMM(address(b),address(a));
        vm.prank(taker);
        reverse.createOrder(50e6,20000);
        (uint gross,uint fee,uint net)=reverse.quoteFill(0,50e6);
        require(gross==1 ether && fee==0.003 ether && net==0.997 ether);
        vm.prank(maker);
        reverse.fillOrder(0,50e6,gross,block.timestamp);
        require(b.balanceOf(maker)==50e6 && a.balanceOf(taker)==net);
    }
    function testRejectInvalidDecimals() public {
        BookToken bad=new BookToken(37);
        vm.expectRevert(bytes("unsupported decimals"));
        new Mixed.ArcSwapAMM(address(a),address(bad));
        vm.expectRevert();
        new Mixed.ArcSwapAMM(address(a),address(this));
    }
    function testLimitsAndRounding() public {
        vm.warp(10);
        vm.expectRevert(bytes("expired"));
        vm.prank(taker);
        book.fillOrder(0,1 ether,50e6,9);
        vm.expectRevert(bytes("payment limit"));
        vm.prank(taker);
        book.fillOrder(0,1 ether,50e6-1,10);
        vm.expectRevert(bytes("fill too small after fee"));
        book.quoteFill(0,1);
        (uint gross,uint fee,)=book.quoteFill(0,1 ether+1);
        require(gross==50e6+1 && fee==150001);
        (,uint left,)=book.orders(0);
        require(left==2 ether);
    }
    function testTaxedPaymentRollsBack() public {
        b.tax();
        vm.expectRevert(bytes("unsupported transfer"));
        vm.prank(taker);
        book.fillOrder(0,1 ether,50e6,block.timestamp);
        (,uint left,)=book.orders(0);
        require(left==2 ether && b.balanceOf(taker)==500e6 && b.balanceOf(maker)==0);
    }
    function testFuzzTokenUnits(uint8 da,uint8 db,uint32 p) public {
        da=da%19; db=db%19;
        uint price=uint(p)+2;
        BookToken x=new BookToken(da);
        BookToken y=new BookToken(db);
        Mixed.ArcSwapAMM pair=new Mixed.ArcSwapAMM(address(x),address(y));
        uint amount=1e6 * 10**uint(da);
        x.mint(maker,amount);
        vm.prank(maker);
        pair.createOrder(amount,price);
        (uint gross,uint fee,uint net)=pair.quoteFill(0,amount);
        require(gross==price*10**uint(db) && net+fee==gross && fee==(gross*30+9999)/10000);
    }

    function testCallbackDuringSettlement() public {
        b.enableHook(address(book));
        vm.prank(taker);book.fillOrder(0,1 ether,50e6,block.timestamp);
        require(b.blocked() && book.escrowedA()==1 ether);
    }
    function testFuzzSettlement(uint64 cut) public {
        uint x = 1e14 + uint(cut) % (2 ether - 2e14);
        vm.prank(taker); book.fillOrder(0,x,100e6,block.timestamp);
        vm.prank(taker); book.fillOrder(0,2 ether-x,100e6,block.timestamp);
        (,uint gross,uint fees,)=book.settlements(0);
        require(gross==100e6 && fees==300000 && book.escrowedA()==0);
        require(b.balanceOf(maker)==gross-fees && b.balanceOf(address(this))==fees);
        require(b.balanceOf(taker)==400e6);
    }
    function testRejectDustAndCollectorBuyer() public {
        vm.expectRevert(bytes("untradable remainder")); book.quoteFill(0,2 ether-1);
        vm.expectRevert(bytes("collector buyer")); book.fillOrder(0,1 ether,50e6,block.timestamp);
    }
    function testCollectorSellerReceivesOneGross() public {
        a.mint(address(this),1 ether); book.createOrder(1 ether,50e6);
        vm.prank(taker); book.fillOrder(1,1 ether,50e6,block.timestamp);
        require(b.balanceOf(address(this))==50e6 && b.balanceOf(taker)==450e6);
    }
    function testCustodyExpiryAndPage() public {
        vm.prank(maker); book.createUntil(1 ether,50e6,block.timestamp+60);
        (Mixed.ArcSwapAMM.Order[] memory rows,Mixed.ArcSwapAMM.Settlement[] memory totals)=book.page(1,100);
        require(rows.length==1 && totals[0].expiry==block.timestamp+60 && book.escrowedA()==3 ether);
        a.mint(address(book),10);
        vm.expectRevert(bytes("escrow protected"));book.recoverSurplus(Mixed.IERC20(address(a)),11);
        book.recoverSurplus(Mixed.IERC20(address(a)),10);
        vm.warp(block.timestamp+60);
        vm.expectRevert(bytes("order expired"));book.quoteFill(1,1 ether);
        vm.prank(taker);book.cancelOrder(1);
        require(a.balanceOf(maker)==8 ether && a.balanceOf(address(book))==book.escrowedA());
    }
}
