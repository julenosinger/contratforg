import {sources} from './sources.js';
import {ledger} from './fees.js';
import {quorum} from './quorum.js';
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
import {successor,candidateProfile,schema,orderType,registryInterface} from './registry.js';
export {schema};
export function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface(c):''}
interface ICandidate {
    ${candidateProfile}
    function count() external view returns(uint256);
    function threshold() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IReview {
    ${c.cctp?'function bookMint(bytes32 id,uint256 amount,bytes32 logKey) external;':''}
    function closed(address a) external view returns(bool);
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
    function quarantine(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${c.cctp?'':sources(false,c.arc)}
    ${quorum(c)}
    ${ledger(c)}
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    // Canonical Order ABI columns, independent of Solidity struct packing.
    mapping(bytes32=>bytes32[24]) private orders;
    function _readOrder(bytes32 id) private view returns(Order memory o){
        bytes32[24] memory columns=orders[id];
        assembly ("memory-safe") {o:=columns}
    }
    function _store(Order calldata o) private {
        // Solidity validates each narrow field during digest calculation.
        // Static ABI tuple. Alias the bounded calldata slice, then let Solidity
        // perform the full typed array assignment (no handwritten storage writes).
        bytes32[24] calldata columns;
        assembly ("memory-safe") {columns:=o}
        orders[o.id]=columns;
    }
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    function _epoch() private view returns(uint256){return IReview(vault).permissionEpoch();}
    function _feeBound() private view returns(uint256){return IReview(vault).feeLimit();}
    function _signer(bytes32 d,bytes calldata signatures) private view returns(address admin){
        ${c.cctp?'_checkRegistry();':''}
        admin=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signatures);
        require(_role(0,admin));
    }
    function _role(uint8 role,address account) private view returns(bool){
        return IReview(vault).roles(role,account);
    }
    function _sync(address a) private view {IReview(vault).accounted(a);}
    function _stops() private view returns(uint256){return IReview(vault).stops();}
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address initialOwner':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        address directory=IRouteAuthority(initialOwner).directory();
        registry=IRouteBook(directory);
        require(registry.governor()==initialOwner);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function _checkRegistry() private view {require(address(registry).codehash==registryCode);}
    function circleOrder(bytes32 id) external view returns(bool){return uint256(orders[id][21])!=0;}
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,${c.amountType} cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        _checkRegistry();
        _sync(asset);
        address governor=v.owner();
        bool restriction=action==2||action==3;
        require(msg.sender==governor || (restriction && _role(1,msg.sender)));
        // Restriction invalidates previously queued reactivation.
        v.consumeChange(governor,restriction?bytes32(0):keccak256(msg.data),false);
        _record();
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    // Evidence of independent review. The subject commits to a single purpose and state.
    // Constructor-only binding in a trailing storage slot. No setters or delegatecall.
    address public vault;
    mapping(bytes32=>bytes32) public reviews;
    mapping(bytes32=>uint256) private overridesBps;
    event ApplicationRate(bytes32 indexed scope,uint256 rate,bool enabled);
    function setAppFee(address a,bytes32 module,bytes32 app,uint256 bps,bool enabled) external policy {
        require(module!=0 && app!=0 && bps<=_feeBound() && (enabled || bps==0));
        bytes32 key=keccak256(abi.encode(a,module,app));
        overridesBps[key]=enabled?bps+1:0;
        emit ApplicationRate(key,bps,enabled);
    }
    function quoteFee(address a,bytes32 module,bytes32 app,uint256 gross) public view returns(uint256){
        uint256 entry=overridesBps[keccak256(abi.encode(a,module,app))];
        return _price(a,module,gross,entry);
    }
    function _price(address a,bytes32 module,uint256 gross,uint256 entry) private view returns(uint256){
        uint256 rate=entry==0?IReview(vault).feeBps(a,module):entry-1;
        require(rate<=_feeBound());
        return gross/10000*rate+(gross%10000)*rate/10000;
    }
    event Review(bytes32 indexed subject,bytes32 indexed report);
    // A credit is a one-use classification, never a payment instruction.
    // All purposes use the same destination chain / tx / canonical log index.
    struct Permit {bytes32 key; bytes32 terms; uint256 expiry;}
    mapping(address=>Permit) private permits;
    event CreditPermit(address indexed asset,bytes32 indexed key,uint256 amount,bytes32 digest);
    function _receiptKey(bytes32 d,bytes calldata proof) private returns(bytes32 key){
        require(_role(4,msg.sender) && block.chainid==${c.chain});
        require(bytes32(proof[:32])!=0 && bytes32(proof[64:96])!=0 && bytes32(proof[96:128])!=0);
        require(uint256(bytes32(proof[128:160]))>=block.timestamp);
        require(reviews[d]==bytes32(proof[96:128]));
        _signer(d,proof[160:]);
        delete reviews[d];
        key=keccak256(abi.encode(block.chainid,proof[:64]));
    }
    function attestCredit(address a,uint256 n,bytes calldata proof) external {
        // Review must specifically certify a direct, non-protocol capital transfer.
        require(n>0 && n<=IReview(vault).quarantine(a));
        uint256 epoch=_epoch();
        bytes32 d=keccak256(abi.encode(separator,address(this),epoch,this.attestCredit.selector,a,n,keccak256(proof[:160])));
        bytes32 key=_receiptKey(d,proof);
        Permit storage p=permits[a];
        p.key=key;
        p.terms=keccak256(abi.encode(n,epoch));
        p.expiry=uint256(bytes32(proof[128:160]));
        emit CreditPermit(a,key,n,d);
    }
    function takeCredit(address a,uint256 n) external onlyVault returns(bytes32){
        Permit storage p=permits[a];
        require(p.expiry>=block.timestamp && p.terms==keccak256(abi.encode(n,_epoch())));
        bytes32 key=p.key;
        delete permits[a];
        return key;
    }
    function review(bytes32 subject,bytes32 report) external policy {
        require(subject!=0);
        reviews[subject]=report;
        emit Review(subject,report);
    }
    ${!c.cctp&&(c.linked||c.unlimited)?successor(false):''}
    ${c.cctp||c.linked||c.unlimited?`function checkSuccessor(address next,bool accept) external onlyVault {
        ${c.cctp?`_checkRegistry();
        bytes32 key=registry.checkSuccessor(vault,next,accept);`:
        `bytes32 key;
        address old=IReview(vault).owner();
        require(ICandidate(next).threshold()>=ICandidate(old).threshold() && !ICandidate(next).paused());
        if(next.codehash!=old.codehash)key=_approved(next,accept);`}
        if(accept && key!=0)delete reviews[key];
    }`:''}
    function order(bytes32 id) external view returns(Order memory){
        // 24 static fields. Return ABI words in schema order.
        Order memory o=_readOrder(id);
        assembly ("memory-safe") {return(o,768)}
    }
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        require(o.operator!=address(0) && _role(3,o.operator));
        bytes32 lane=keccak256(abi.encode(TURBO,o.sourceChain,o.source,o.routeVersion,o.emitter));
        uint256 entry=overridesBps[keccak256(abi.encode(o.asset,lane,o.application))];
        require(o.fee==(entry==0?quoteFee(o.asset,TURBO,o.application,o.gross):_price(o.asset,TURBO,o.gross,entry)));
        _accept(o,signature);
    }
    // An Order signed with operator zero is exclusively a recovery instruction.
    // Same canonical replay sets and independent quorum, no payment permission.
    function recoverOrder(Order calldata o,bytes calldata signature) external {
        require(o.operator==address(0) && o.fee==0);
        _accept(o,signature);
    }
    function _accept(Order calldata o,bytes calldata signature) private {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==_epoch());
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id][0]==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce] && (o.operator==address(0) || !invoiced[op]));
        bytes32 d=digest(o);
        address signer=_signer(d,signature);
        bool historical;
        consumed[op]=true;
        nonces[o.nonce]=true;
        _store(o);
        ${c.cctp?`_checkRegistry();
        if(o.routeVersion!=0){
            if(o.operator!=address(0))_unused(o.circleNonce);
            else require(o.circleNonce!=0 && !usedNonce[o.circleNonce]);
            require(reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        historical=registry.reserve(o.id);
        if(o.operator==address(0) && o.routeVersion!=0 && ITransmitter(${c.transmitter}).usedNonces(o.circleNonce)!=0)
            historical=true;`:`
        require(o.routeVersion==0 && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
        historical=_source(o,true);`}
        if(o.operator==address(0)){
            if(historical || o.sourceSender!=o.beneficiary){
                require(reviews[d]!=0);
                delete reviews[d];
            }
        }else _claim(o.application,o.id);
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        if(o.operator!=address(0))_reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function _unused(bytes32 nonce) private view {
        require(nonce!=0 && !usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
    }
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(_role(0,msg.sender) && (_stops()&256)==0 && v.intentState(id)>=2);
        _unused(nonce);
        require(reservedNonce[nonce]==id && assigned[nonce]==0 && expected[id]==0 && uint256(orders[id][15])!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(_stops()&256==0);
        _unused(oldNonce);
        _unused(next);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    // No mint, delegation or external issuer call. Order and receipt have distinct approvals.
    // Proof prefix: destination tx, log index, finalized block hash, evidence root, expiry.
    event HistoricalMint(bytes32 indexed id,bytes32 indexed key,bytes32 indexed nonce,bytes32 digest,uint256 amount);
    function recoverMint(bytes32 id,bytes calldata m,bytes calldata proof) external {
        _checkRegistry();
        bytes32 nonce=bytes32(m[12:44]);
        require(id!=0 && nonce!=0 && reservedNonce[nonce]==id && !usedNonce[nonce]);
        require(expected[id]==0 || expected[id]==nonce);
        require(ITransmitter(${c.transmitter}).usedNonces(nonce)==1);
        (uint256 n,bytes32 pin)=registry.historical(id,m,vault);
        bytes32 d=keccak256(abi.encode(separator,address(this),_epoch(),orders[id],keccak256(m),pin,keccak256(proof[:160])));
        bytes32 key=_receiptKey(d,proof);
        usedNonce[nonce]=true;
        assigned[nonce]=id;
        expected[id]=nonce;
        IReview(vault).bookMint(id,n,key);
        emit HistoricalMint(id,key,nonce,d,n);
    }
    function recheck(bytes32 id,bytes calldata m) external view onlyVault {
        registry.validate(id,m,vault);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        _unused(nonce);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}
