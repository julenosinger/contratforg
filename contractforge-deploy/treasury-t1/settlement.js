import {service} from './routes.js';
export function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){
        Reconciliation storage r=_resolution(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(r.slot,j)))}
            return(out,128)
        }
    }
    function _use(bytes32 proof) private {
        require(proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
    }
    function _classify(bytes32 id,uint256 n,bytes32 proof) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(n>0);
        _use(proof);
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        if(_statusOf(id)==State.Failed){
            _active(256);
            refundable[id]+=credited;
            emit UserEscrow(id,i.beneficiary,refundable[id]);
            return;
        }
        if(credited>0)r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(64) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(_statusOf(id)==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_held(i.asset)>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        _release(id,i.asset,true);
        Book storage b=_book(i.asset);
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;

        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    event Restored(bytes32 indexed id,address indexed asset,address indexed from,uint256 amount,bytes32 provenance);
    function restore(bytes32 id,uint256 n,bytes32 provenance) external ${c.assets.some(a=>a.native)?'payable ':''}open(384) nonReentrant {
        evidence.recover(id,msg.sender,n,provenance);
        address a=_intent(id).asset;
        _fund(a,n,id);
        emit Restored(id,a,msg.sender,n,provenance);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(128) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(_isCircle(intentId))require(_resolution(intentId).status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(128) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=_intent(id);
        require(i.asset==a);
        if(_statusOf(id)==State.Failed){
            ${c.cctp?'require(!_isCircle(id));':''}
        }else require(_statusOf(id)==State.Fulfilled);
        uint256 prior=_resolution(id).received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _classify(id,n,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)));
    }
${c.cctp?`
    function _isCircle(bytes32 id) private view returns(bool){return evidence.circleOrder(id);}
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};

    bytes32 private dependencies;
    bytes32 private pendingHook;
    address private constant SERVICE=${ethers.utils.getAddress(service(c.chain))};
    // Only the exact ABI-encoded executeWithCrossChainToken payload committed by
    // the registry is accepted. No forwarding or user-chosen target.
    fallback(bytes calldata input) external returns(bytes memory){
        require(msg.sender==SERVICE && pendingHook!=0 && pendingHook==keccak256(input));
        delete pendingHook;
        return abi.encode(keccak256("circle-cctpx-execute-success"));
    }
    function bookMint(bytes32 id,uint256 n,bytes32 key) external open(384) nonReentrant {
        _onlyEvidence();
        require(_statusOf(id)>=State.Fulfilled);
        address a=_intent(id).asset;
        _capital[a]+=n;
        require(_held(a)>=_capital[a]);
        _classify(id,n,key);
    }
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash,SERVICE.codehash));
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(128) nonReentrant {
        require(_statusOf(id)>=State.Fulfilled && attestation.length>0);
        require(dependencies==_dependencies());
        address asset=_intent(id).asset;
        (uint256 n,bytes32 nonce,bytes32 hook)=evidence.verify(id,m);
        pendingHook=hook;
        uint256 held=_held(asset);
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(pendingHook==0 && dependencies==_dependencies() && _held(asset)==held+n);
        if(hook!=0)evidence.recheck(id,m);
        _capital[asset]+=n;
        bytes32 proof=keccak256(m);
        _classify(id,n,proof);
        emit Mint(id,nonce,proof);
    }`:''}
    mapping(bytes32=>uint256) public refundable;
    event UserEscrow(bytes32 indexed id,address indexed beneficiary,uint256 remaining);
    // Anyone may relay. The verified beneficiary is immutable and cannot be redirected.
    function claimCancelled(bytes32 id,uint256 n) external open(272) nonReentrant {
        Intent storage i=_intent(id);
        address a=i.asset;
        _withdrawal(a,n);
        refundable[id]-=n;
        escrowed[a]-=n;
        _push(a,i.beneficiary,n);
        emit UserEscrow(id,i.beneficiary,refundable[id]);
    }`;
}
