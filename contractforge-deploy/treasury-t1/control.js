// All time-locked changes are bound to their complete ABI calldata and the current policy epoch.
export function controls(c){
 return `
    enum Domain { Intents, Reservations, Fulfillments, Deposits, Withdrawals, Rebalancing, Settlement, Reimbursement, Recovery }
    uint256 public stops=63;
    uint256 public policyVersion=1;
    uint256 public permissionEpoch=1;
    uint256 public feeVersion=1;
    uint256 public feeLimit=MAX_FEE;
    uint256 public lifetime=MAX_LIFETIME;
    uint256 public constant POLICY_DELAY=${c.policyDelay};
    mapping(bytes32=>uint256) public eta;
    mapping(address=>uint256) public outstanding;
    mapping(address=>uint256) public depositLimit;
    mapping(address=>uint256) public withdrawalLimit;
    mapping(address=>bool) public closed;
    bytes32 public controlReceipt;
    event Breaker(uint256 previous,uint256 current,address indexed caller);
    event Scheduled(bytes32 indexed key,uint256 ready);
    event Risk(address indexed asset,uint256 indexed version,bytes beforePolicy,bytes afterPolicy);
    event Closed(address indexed asset);
    event GlobalPolicy(uint256 version,uint256 oldFee,uint256 newFee,uint256 oldLife,uint256 newLife);
    function _active(Domain d) private view {require((stops & (1<<uint256(d)))==0);}
    modifier open(Domain d){_active(d);_;}
    function _stable() private view {require(!_reentrancyGuardEntered());}
    modifier stable(){_stable();_;}
    function _receipt() private {controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));}
    function paused() external view returns(bool){return stops!=0;}
    function _stop(uint256 next) private {
        emit Breaker(stops,next,msg.sender);
        if((next & ~stops)!=0)++permissionEpoch;
        stops=next;
        emit Halt(msg.sender,next!=0);
        _receipt();
    }
    function pause() external stable {
        require(roles[Role.Guardian][msg.sender]||msg.sender==owner);
        _stop(stops|63);
    }
    function unpause() external {_checkOwner();_stop(0);}
    function setStop(uint8 domain,bool stop) external stable {
        require(domain<9 && (msg.sender==owner || (stop && roles[Role.Guardian][msg.sender])));
        uint256 bit=1<<domain;
        _stop(stop?stops|bit:stops & ~bit);
    }
    function schedule(bytes32 callHash) external governance {
        bytes32 key=keccak256(abi.encode(callHash,policyVersion,owner));
        eta[key]=block.timestamp+POLICY_DELAY;
        emit Scheduled(key,eta[key]);
    }
    function _delay() private {
        bytes32 key=keccak256(abi.encode(keccak256(msg.data),policyVersion,owner));
        require(eta[key]>0 && block.timestamp>=eta[key] && block.timestamp<eta[key]+7 days);
        delete eta[key];
        ++policyVersion;
    }
    function updateGlobal(uint256 cap,uint256 life) external governance {
        _delay();
        require(cap<=2000 && life>0 && life<=30 days);
        emit GlobalPolicy(policyVersion,feeLimit,cap,lifetime,life);
        feeLimit=cap;lifetime=life;
        ++feeVersion;
    }
    function _snapshot(address a) private view returns(bytes memory) {
        return abi.encode(policies[a],depositLimit[a],withdrawalLimit[a]);
    }
    function updateRisk(address a,uint256[10] calldata x) external governance {
        _delay();
        Policy storage p=policies[a];
        require(!closed[a] && p.single!=0 && x[2]<=x[0] && x[0]<=x[1]);
        for(uint256 j=0;j<10;j++)require(x[j]<=type(uint128).max);
        require(x[3]>=x[4] && x[4]>=x[5] && x[5]<=p.single && x[6]>=x[5]);
        require(x[7]>0 && x[7]<=p.single && x[8]>0 && x[8]<=p.single && x[9]>=x[8] && x[9]>=x[5]);
        Book storage b=_books[a];
        require(b.locked+b.pending<=x[3] && b.pending<=x[4]);
        if(outstanding[a]!=0){
            require(x[0]==p.minimum && x[4]>=p.maxPending && x[5]>=p.maxPayment && x[6]>=p.dailyPayments && x[9]>=p.daily);
        }
        bytes memory old=_snapshot(a);
        p.minimum=x[0];p.target=x[1];p.emergency=x[2];p.exposure=x[3];p.maxPending=x[4];
        p.maxPayment=x[5];p.dailyPayments=x[6];depositLimit[a]=x[7];withdrawalLimit[a]=x[8];p.daily=x[9];
        emit Risk(a,policyVersion,old,_snapshot(a));
    }
    function reduceExposure(address a,uint256 cap) external only(Role.Guardian) stable {
        Policy storage p=policies[a];
        require(cap<p.exposure && cap>=_books[a].locked+_books[a].pending);
        bytes memory old=_snapshot(a);
        _receipt();
        p.exposure=cap;
        emit Risk(a,++policyVersion,old,_snapshot(a));
    }
    function closeAsset(address a) external governance {
        _delay();
        require(!closed[a] && policies[a].single>0 && outstanding[a]==0 && _books[a].locked==0 && _books[a].pending==0);
        closed[a]=true;
        policies[a].minimum=0;
        policies[a].deposit=false;
        policies[a].fulfill=false;
        policies[a].withdraw=true;
        emit Closed(a);
    }
    ${c.cctp?`function setRoute(uint32 source,bool enabled) external governance {
        if(enabled) _delay();else ++policyVersion;
        ++permissionEpoch;
        evidence.route(source,enabled);
    }`:''}
`;
}
