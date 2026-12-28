import {ledger} from './fees.js';
import {quorum} from './quorum.js';
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
export const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce)';
export function evidence(c){
 return `
struct Order {
    ${schema.slice(6,-1).split(',').join(';\n    ')};
}
interface IReview {
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${quorum(c)}
    ${ledger()}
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
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("3"),block.chainid,msg.sender));
${(c.sources||[]).map(r=>'        routes['+r.domain+']=Route('+r.chain+','+r.token+','+r.messenger+',true);').join('\n')}
    }
    ${c.cctp?`function setRoute(uint32 domain,bool enabled) external {
        IReview v=IReview(vault);
        require(routes[domain].chain!=0 && v.owner()==msg.sender);
        v.accounted(address(0));
        v.consumeChange(msg.sender,enabled?keccak256(msg.data):bytes32(0),false);
        routes[domain].enabled=enabled;

        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit RouteStatus(domain,enabled);
    }
`:''}
    function order(bytes32 id) external view returns(Order memory){return orders[id];}
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch() && v.roles(3,o.operator));
        require(block.chainid==${c.chain} && o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce]);
        ${c.cctp?`if(o.asset==0x3600000000000000000000000000000000000000){
            Route storage r=routes[o.source];
            require(o.emitter==r.messenger && o.circleNonce!=0 && reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
            require(r.enabled && r.chain==o.sourceChain && r.token==o.sourceToken);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10);
            require(o.burnAmount-o.gross<=o.maxFee);
        }else `:''}require(o.emitter==emitter[o.sourceChain] && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
        bytes32 d=digest(o);
        address signer=_verifyQuorum(d,signature);
        require(v.roles(0,signer));
        _register(o);
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        _reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(v.roles(0,msg.sender) && (v.stops()&256)==0 && (v.intentState(id)==2 || v.intentState(id)==3));
        require(reservedNonce[nonce]==id && nonce!=0 && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(IReview(vault).stops()&256==0 && !usedNonce[oldNonce]);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce) {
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
        require(!usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
        usedNonce[nonce]=true;
        received=o.burnAmount-charged;
    }`:''}
}
`;
}
