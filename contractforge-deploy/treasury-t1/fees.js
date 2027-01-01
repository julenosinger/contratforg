export function ledger(c){
 return `
    bytes32 private constant TURBO=keccak256("Turbo Bridge");
    mapping(address=>mapping(bytes32=>uint256)) public earnedByModule;
    struct Receipt {
        address asset;
        bytes32 module;
        bytes32 application;
        bytes32 operation;
        address payer;
        uint256 version;
        uint256 due;
        uint256 received;
        uint256 refunded;
        uint256 withdrawn;
    }
    mapping(bytes32=>Receipt) private receipts;
    // One economic operation per application, across all assets and modules.
    mapping(bytes32=>bool) private committed;
    // Service operation must be the canonical origin leg, not a relayer request ID.
    mapping(bytes32=>bool) private invoiced;
    function _claim(bytes32 application,bytes32 operation) private returns(bytes32 key){
        key=keccak256(abi.encode(application,operation));
        require(!committed[key]);
        committed[key]=true;
    }
    mapping(address=>uint256) public withdrawnRevenue;
    mapping(address=>uint256) public refundedRevenue;
    event Billed(bytes32 indexed key,bytes32 indexed app,bytes32 indexed operation,address asset,bytes32 module,address payer,uint256 due,uint256 version);
    event Disbursed(bytes32 indexed key,uint256 amount,bool refund);
    function receipt(bytes32 key) external view returns(Receipt memory){_sync(address(0));
        Receipt memory r=receipts[key];
        // Ten static words. No dynamic offsets.
        assembly ("memory-safe") {return(r,320)}
    }
    function _bill(bytes32 key,Receipt memory r) private {
        require(r.payer!=address(0) && r.operation!=0 && receipts[key].payer==address(0));
        receipts[key]=r;
        emit Billed(key,r.application,r.operation,r.asset,r.module,r.payer,r.due,r.version);
    }
    function bill(address a,bytes32 module,bytes32 application,bytes32 operation,address payer,uint256 gross)
      external returns(bytes32 key) {
        IReview v=IReview(vault);
        _sync(a);
        require(_role(0,msg.sender) && _stops()&8==0);
        require(module!=TURBO && application!=0${c.unlimited?'':' && gross<=type(uint128).max'});
        require(!invoiced[operation] && !consumed[operation]);
        invoiced[operation]=true;
        key=_claim(application,operation);
        uint256 due=quoteFee(a,module,application,gross);
        require(due>0 && due<=v.depositLimit(a));
        _bill(key,Receipt(a,module,application,operation,payer,v.feeVersion(),due,0,0,0));
    }
    function charge(bytes32 id) external onlyVault {
        Order memory o=_readOrder(id);
        ${c.cctp?`if(o.routeVersion!=0){
            (,uint8 state)=registry.status(o.source,o.asset);
            require(state!=3 && address(registry).codehash==registryCode);
        }`:''}
        _bill(keccak256(abi.encode(TURBO,id,vault)),Receipt(o.asset,TURBO,o.application,id,o.sourceSender,orderFeeVersion[id],o.fee,0,0,0));
    }
    function collect(address a,bytes32 m,bytes32 key,uint256 n,address payer) external onlyVault {
        Receipt storage r=receipts[key];
        require(m!=TURBO && r.module==m && r.asset==a && r.payer==payer);
        require((r.received+=n)<=r.due);
        earnedByModule[a][m]+=n;
    }
    function debit(bytes32 key,uint256 n,bool refund) external onlyVault returns(address a,address payer){
        Receipt storage r=receipts[key];
        a=r.asset;
        require(r.refunded+r.withdrawn+n<=r.received);
        if(refund){
            require(r.module!=TURBO);
            r.refunded+=n;refundedRevenue[a]+=n;
            payer=r.payer;
        }else{
            r.withdrawn+=n;withdrawnRevenue[a]+=n;
        }
        emit Disbursed(key,n,refund);
    }`;
}
export function fees(native){
 return `
    function collectFee(address a,bytes32 module,bytes32 key,uint256 amount) external ${native?'payable ':''}open(8) nonReentrant {
        require(_policy(a).deposit && amount<=_policy(a).limits[7]);
        evidence.collect(a,module,key,amount,msg.sender);
        _pull(a,amount);
        _earn(a,module,key,amount);
    }
    function disburse(bytes32 key,uint256 n,bool refund) external governance open(16) nonReentrant {
        (address a,address payer)=evidence.debit(key,n,refund);
        _withdrawal(a,n);
        if(!refund)emit RevenuePaid(a,n);
        _book(a).revenue-=n;
        _push(a,refund?payer:owner,n);
    }`;
}
