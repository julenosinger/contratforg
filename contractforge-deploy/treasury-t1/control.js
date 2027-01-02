// All time-locked changes are bound to their complete ABI calldata and the current policy epoch.
export function controls(c){
 return `
    enum Domain { Intents, Reservations, Fulfillments, Deposits, Withdrawals, Rebalancing, Settlement, Reimbursement, Recovery }
    uint256 public stops=63;
    uint256 private incident;
    bool public broadPause=true;
    uint256 private generation;
    event Incident(uint8 indexed domain,bool blocked,bytes32 reason,address indexed actor);
    uint256 public policyVersion=1;
    uint256 public permissionEpoch=1;
    uint256 public feeVersion=1;
    uint256 public feeLimit=${c.cap};
    uint256 public lifetime=MAX_LIFETIME;
    uint256 public constant POLICY_DELAY=${c.policyDelay};
    mapping(bytes32=>uint256) public eta;
    mapping(address=>uint256) public outstanding;
    function depositLimit(address a) external view returns(uint256){return _policy(a).deposit?_policy(a).limits[7]:0;}
    mapping(address=>bool) public closed;
    bytes32 public controlReceipt;
    event Breaker(uint256 previous,uint256 current,address indexed caller);
    event Scheduled(bytes32 indexed key,uint256 ready);
    event Risk(address indexed asset,uint256 indexed version,uint256[10] beforePolicy,uint256[10] afterPolicy);
    event Closed(address indexed asset);
    event GlobalPolicy(uint256 version,uint256 oldFee,uint256 newFee,uint256 oldLife,uint256 newLife);
    function _advance() private {++permissionEpoch;++policyVersion;}
    function _active(uint256 mask) private view {require(stops & mask==0);}
    modifier open(uint256 mask){_active(mask);_;}
    function _stable() private view {require(!_reentrancyGuardEntered());}
    modifier stable(){_stable();_;}
    function _receipt() private {controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));}
    function paused() external view returns(bool){return stops!=0;}
    function _stop(uint256 next,bool restrictive) private {
        emit Breaker(stops,next,msg.sender);
        if(restrictive){
            _advance();
            if(pendingOwner!=address(0))_clearPending();
        }
        stops=next;
        emit Halt(msg.sender,next!=0);
        _receipt();
    }
    function pause() external stable {
        require(_hasRole(Role.Guardian,msg.sender)||msg.sender==owner);
        bool fresh=!broadPause;
        broadPause=true;
        emit Incident(9,true,keccak256("exposure freeze"),msg.sender);
        _stop(stops|63,fresh);
    }
    function unpause() external {
        _checkOwner();
        broadPause=false;
        emit Incident(9,false,keccak256("resume exposure"),msg.sender);
        _stop(incident,false);
    }
    function setStop(uint8 domain,bool stop) external {respond(domain,stop,keccak256("manual control"));}
    function respond(uint8 domain,bool stop,bytes32 reason) public stable {
        require(reason!=0 && domain<9 && (msg.sender==owner || (stop && _hasRole(Role.Guardian,msg.sender))));
        uint256 bit=1<<domain;
        bool fresh=stop && incident&bit==0;
        incident=stop?incident|bit:incident & ~bit;
        emit Incident(domain,stop,reason,msg.sender);
        _stop(incident | (broadPause?63:0),fresh);
    }
    function consumeChange(address principal,bytes32 hash,bool rotation) external stable {
        _onlyEvidence();require( principal==owner);
        if(hash==0)++policyVersion;else _wait(hash);
        ++permissionEpoch;
        if(rotation)++generation;
        if(hash!=0)++feeVersion; // A delayed Evidence update can change application terms.
    }

    function independent(address a) external view returns(bool){
        return a!=owner && a!=pendingOwner && occupied[a]==0 && a!=address(this);
    }
    function schedule(bytes32 callHash) external governance {
        bytes32 key=keccak256(abi.encode(callHash,policyVersion,owner));
        eta[key]=block.timestamp+POLICY_DELAY;
        emit Scheduled(key,eta[key]);
    }
    function _delay() private {_wait(keccak256(msg.data));}
    function _wait(bytes32 hash) private {
        bytes32 key=keccak256(abi.encode(hash,policyVersion,owner));
        require(eta[key]>0 && block.timestamp>=eta[key] && block.timestamp<eta[key]+7 days);
        delete eta[key];
        ++policyVersion;
    }
    function updateGlobal(uint256 cap,uint256 life) external governance {
        _delay();
        require(cap<=MAX_FEE && life>0 && life<=30 days);
        emit GlobalPolicy(policyVersion,feeLimit,cap,lifetime,life);
        feeLimit=cap;lifetime=life;
        ++feeVersion;
    }
    event AssetControl(address indexed token,${c.unlimited?'':'uint256 ceiling,'}bool fulfillment);
    function addAsset(address a,uint8 decimals,${c.unlimited?'':'uint128 ceiling,'}bytes32 fingerprint) external governance {
        _delay();
        Policy storage p=_policy(a);
        require(a.code.length>0 && a!=address(this) && ${c.unlimited?'!p.enrolled':'p.single==0 && ceiling>0'} && a.codehash==fingerprint && decimals<=36);
        tokenHash[a]=fingerprint;
        p.decimals=decimals;
        _held(a);
        p.deposit=true;
        p.withdraw=true;
        ${c.unlimited?'p.enrolled=true;':'p.single=ceiling;'}
        // Zero operating limits until the governance risk policy is executed.
        emit AssetControl(a,${c.unlimited?'':'ceiling,'}false);
    }
    function setFulfillment(address a,bool enabled) external governance {
        _delay();
        Policy storage p=_policy(a);
        require(!_closed(a) && ${c.unlimited?'p.enrolled':'p.single!=0'} && (!enabled || p.limits[5]>0));
        p.fulfill=enabled;
        ++permissionEpoch;
        emit AssetControl(a,${c.unlimited?'':'p.single,'}enabled);
    }
    function applyRisk(address a,uint256[10] calldata x) external {
        _onlyEvidence();
        Policy storage p=_policy(a);
        Book storage b=_book(a);
        if(_closed(a)){
            for(uint256 j=0;j<7;j++)require(x[j]==p.limits[j]);
        }
        require(${c.unlimited?'p.enrolled':'x[7]<=p.single && x[8]<=p.single && x[5]<=p.single'});
        require(b.locked+b.pending<=x[3] && b.pending<=x[4]);
        if(outstanding[a]!=0){
            require(x[0]==p.limits[0] && x[4]>=p.limits[4] && x[5]>=p.limits[5] && x[6]>=p.limits[6] && x[9]>=p.limits[9]);
        }
        emit Risk(a,policyVersion,p.limits,x);
        p.limits=x;
    }
    function reduceExposure(address a,uint256 cap) external only(Role.Guardian) stable {
        Policy storage p=_policy(a);
        require(!_closed(a) && cap<p.limits[3] && cap>=_book(a).locked+_book(a).pending);
        uint256[10] memory old=p.limits;
        _receipt();
        p.limits[3]=cap;
        emit Risk(a,++policyVersion,old,p.limits);
    }
    function closeAsset(address a) external governance {
        _delay();
        Policy storage p=_policy(a);
        Book storage b=_book(a);
        require(!_closed(a) && ${c.unlimited?'p.enrolled':'p.single>0'} && outstanding[a]==0 && b.locked==0 && b.pending==0);
        require(p.limits[7]>0 && p.limits[8]>0);
        closed[a]=true;
        p.limits[0]=0;
        p.limits[2]=0;
        p.deposit=false;
        p.fulfill=false;
        p.withdraw=true;
        emit Closed(a);
    }
`;
}
