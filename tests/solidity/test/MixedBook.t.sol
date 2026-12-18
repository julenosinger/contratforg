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
    constructor(uint8 d) { decimals = d; }
    function tax() external { taxed = true; }
    function mint(address to, uint256 amount) external { balanceOf[to] += amount; }
    function transfer(address to, uint256 amount) external returns (bool) {
        return transferFrom(msg.sender,to,amount);
    }
    function transferFrom(address from,address to,uint256 amount) public returns (bool) {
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
}
