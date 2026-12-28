export function fees(native){
 return `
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
    mapping(address=>uint256) public withdrawnRevenue;
    mapping(address=>uint256) public refundedRevenue;
    event Billed(bytes32 indexed key,bytes32 indexed app,bytes32 indexed operation,address asset,bytes32 module,address payer,uint256 due,uint256 version);
    event Disbursed(bytes32 indexed key,uint256 amount,bool refund);
    function receipt(bytes32 key) external view stable returns(Receipt memory){return receipts[key];}
    function _bill(bytes32 key,Receipt memory r) private {
        require(r.payer!=address(0) && r.operation!=0 && receipts[key].payer==address(0));
        receipts[key]=r;
        emit Billed(key,r.application,r.operation,r.asset,r.module,r.payer,r.due,r.version);
    }
    function bill(address a,bytes32 module,bytes32 application,bytes32 operation,address payer,uint256 gross)
      external only(Role.Admin) stable open(Domain.Deposits) returns(bytes32 key) {
        require(module!=TURBO && application!=0 && policies[a].deposit && gross<=type(uint128).max);
        key=keccak256(abi.encode(application,operation));
        uint256 rate=feeBps[a][module];
        uint256 due=gross*rate/10000;
        require(rate<=feeLimit && due>0 && due<=depositLimit[a]);
        _bill(key,Receipt(a,module,application,operation,payer,feeVersion,due,0,0,0));
    }
    function collectFee(address a,bytes32 module,bytes32 key,uint256 amount) external ${native?'payable ':''}open(Domain.Deposits) nonReentrant {
        Receipt storage r=receipts[key];
        require(module!=TURBO && r.module==module && r.asset==a && r.payer==msg.sender);
        require(policies[a].deposit && amount<=depositLimit[a] && r.received+amount<=r.due);
        _pull(a,amount);
        r.received+=amount;
        _earn(a,module,key,amount);
    }
    function disburse(bytes32 key,uint256 n,bool refund) external governance open(Domain.Withdrawals) nonReentrant {
        Receipt storage r=receipts[key];
        address a=r.asset;
        require(policies[a].withdraw && n<=withdrawalLimit[a] && r.refunded+r.withdrawn+n<=r.received);
        if(refund){
            require(r.module!=TURBO);
            r.refunded+=n;
            refundedRevenue[a]+=n;
        }else{
            r.withdrawn+=n;
            withdrawnRevenue[a]+=n;
            emit RevenuePaid(a,n);
        }
        _books[a].revenue-=n;
        _push(a,refund?r.payer:owner,n);
        emit Disbursed(key,n,refund);
    }`;
}
