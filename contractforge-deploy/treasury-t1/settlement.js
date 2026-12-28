export function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){return _progress[id];}
    function _credit(bytes32 id,bytes32 proof,uint256 n) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(_state[id]==State.Fulfilled && n>0 && proof!=0 && !usedProof[proof] && r.received<i.gross);
        usedProof[proof]=true;
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(Domain.Settlement) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(_state[id]==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_balance(i.asset,address(this))>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        outstanding[i.asset]--;
        Book storage b=_books[i.asset];
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;
        receipts[keccak256(abi.encode(TURBO,id,address(this)))].received=i.fee;
        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(Domain.Reimbursement) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(asset==USDC)require(_progress[intentId].status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(Domain.Reimbursement) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=intents[id];
        require(_state[id]==State.Fulfilled && i.asset==a);
        uint256 prior=_progress[id].received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _credit(id,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)),n);
    }
${c.cctp?`
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};
    mapping(bytes32=>bool) public usedNonce;
    bytes32 private dependencies;
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash));
    }
    function bindMessage(bytes32 id,bytes32 nonce) external stable only(Role.Admin) open(Domain.Recovery) {
        require(_state[id]==State.Fulfilled);
        evidence.bind(id,nonce);
    }
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external governance open(Domain.Recovery) {
        _delay();
        require(_progress[id].status==Resolution.Due && !usedNonce[oldNonce]);
        evidence.replace(id,oldNonce,next);
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(Domain.Reimbursement) nonReentrant {
        require(_state[id]==State.Fulfilled && intents[id].asset==USDC && attestation.length>0);
        require(dependencies==_dependencies());
        (uint256 n,bytes32 nonce)=evidence.verify(id,m);
        require(!usedNonce[nonce] && ITransmitter(TRANSMITTER).usedNonces(nonce)==0);
        usedNonce[nonce]=true;
        uint256 held=_balance(USDC,address(this));
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(dependencies==_dependencies() && _balance(USDC,address(this))==held+n);
        _capital[USDC]+=n;
        bytes32 proof=keccak256(m);
        _credit(id,proof,n);
        emit Mint(id,nonce,proof);
    }`:''}`;
}
