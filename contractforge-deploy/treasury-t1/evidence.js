// The evidence contract has no spending authority. Only the deploying vault can consume orders.
export const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch)';
export function evidence(c){
 return `
struct Order {
    ${schema.slice(6,-1).split(',').join(';\n    ')};
}
contract TreasuryEvidence {
    address public immutable vault;
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    mapping(bytes32=>Order) private orders;
    struct Route {uint256 chain; address token; address messenger; bool enabled;}
    mapping(uint32=>Route) public routes;
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(){
        vault=msg.sender;
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("2"),block.chainid,msg.sender));
${(c.sources||[]).map(r=>'        routes['+r.domain+']=Route('+r.chain+','+r.token+','+r.messenger+',true);').join('\n')}
    }
    function route(uint32 domain,bool enabled) external onlyVault {
        require(routes[domain].chain!=0);
        routes[domain].enabled=enabled;
        emit RouteStatus(domain,enabled);
    }
    function order(bytes32 id) external view returns(Order memory){return orders[id];}
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function consume(Order calldata o,bytes calldata signature) external onlyVault returns(address signer,bytes32 op){
        require(block.chainid==${c.chain} && o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce]);
        ${c.cctp?`if(o.asset==0x3600000000000000000000000000000000000000){
            Route storage r=routes[o.source];
            require(r.enabled && r.chain==o.sourceChain && r.token==o.sourceToken);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10);
            require(o.burnAmount-o.gross<=o.maxFee);
        }else `:''}require(o.maxFee==0 && o.burnAmount==0);
        bytes32 d=digest(o);
        signer=ECDSA.recover(d,signature);
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        emit Bound(o.id,op,d,signer);
    }
    ${c.cctp?`
    function bind(bytes32 id,bytes32 nonce) external onlyVault {
        require(nonce!=0 && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function replace(bytes32 id,bytes32 oldNonce,bytes32 next) external onlyVault {
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0);
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function verify(bytes32 id,bytes calldata m) external view returns(uint256 received,bytes32 nonce) {
        Order storage o=orders[id];
        Route storage r=routes[o.source];
        require(m.length==408 && o.burnAmount!=0 && block.chainid==${c.chain});
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id);
        require(bytes32(m[44:76])==_word(r.messenger) && bytes32(m[76:108])==_word(${c.messenger}));
        require(bytes32(m[108:140])==_word(vault) && uint32(bytes4(m[140:144]))==2000 && uint32(bytes4(m[144:148]))==2000);
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(expiry==0 || expiry>block.number);
        received=o.burnAmount-charged;
    }`:''}
}
`;
}
