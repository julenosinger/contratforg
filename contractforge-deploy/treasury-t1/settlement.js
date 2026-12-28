// V2 header 148 bytes, burn payload 228 bytes plus one intent word.
// Caller restriction prevents third parties minting outside the reconciliation transaction.
export function settlement(c) {
  return `
    function _settle(bytes32 id,bytes32 proof) private {
        Intent storage i=intents[id];
        require(intentState[id]==State.Fulfilled && proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
        i.proof=proof;
        intentState[id]=State.Settled;
        Book storage b=books[i.asset];
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;
        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,proof,i.gross);
        emit IntentSettled(id);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) live nonReentrant {
        require(asset!=address(0) ${c.cctp?'&& asset!=USDC':''});
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) live nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=intents[id];
        require(intentState[id]==State.Fulfilled && i.asset==a && i.gross==n);
        _pull(a,n);
        _settle(id,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender)));
    }
${c.cctp?`
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};
    address public constant BURN_TOKEN=${c.burn};
    uint32 public constant SOURCE=0;
    mapping(bytes32=>bool) public usedNonce;
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) live nonReentrant {
        Intent storage i=intents[id];
        require(intentState[id]==State.Fulfilled && i.asset==USDC && i.source==SOURCE);
        require(m.length==408 && attestation.length!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==SOURCE && uint32(bytes4(m[8:12]))==26);
        bytes32 nonce=bytes32(m[12:44]);
        require(nonce!=0 && !usedNonce[nonce]);
        require(bytes32(m[44:76])==_word(MESSENGER) && bytes32(m[76:108])==_word(MESSENGER));
        require(bytes32(m[108:140])==_word(address(this)) && uint32(bytes4(m[144:148]))>=2000);
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(BURN_TOKEN));
        require(bytes32(m[184:216])==_word(address(this)) && bytes32(m[376:408])==id);
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=uint256(bytes32(m[280:312])) && uint256(bytes32(m[216:248]))==i.gross+charged);
        usedNonce[nonce]=true;
        uint256 held=getVaultBalance(USDC);
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(getVaultBalance(USDC)==held+i.gross);
        bytes32 proof=keccak256(m);
        _settle(id,proof);
        emit Mint(id,nonce,proof);
    }`:''}`;
}
