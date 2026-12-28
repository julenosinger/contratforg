import {settlement} from './settlement.js';

export function vault(c) {
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
interface IMetadata { function decimals() external view returns(uint8); }
interface ITransmitter { function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        uint256 minimum;
        uint256 target;
        uint256 emergency;
        uint256 exposure;
        uint256 single;
        uint256 daily;
        uint256 maxPending;
        uint256 maxPayment;
        uint256 dailyPayments;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint32 source;
        uint256 destination;
        uint256 deadline;
        bytes32 origin;
        bytes32 proof;
        bool locked;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bool public paused = true;
    uint256 public constant MAX_FEE = ${c.cap};
    uint256 public constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address public constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) public books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) public intentState;
    mapping(bytes32=>bool) public usedOrigin;
    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;
    mapping(address=>mapping(bytes32=>uint256)) public earnedByModule;
    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    modifier governance(){ require(msg.sender==owner); _; }
    modifier only(Role role){ require(roles[role][msg.sender]); _; }
    modifier live(){ require(!paused); _; }
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        owner=${c.owner};
        require(owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _role(Role.'+k+','+v+',true);').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${c.assets.map(a=>`        _register(${a.token},"${a.symbol}",Policy(${a.values.join(',')}));
${a.fees.map(([k,v])=>'        _rate('+a.token+',keccak256("'+k+'"),'+v+');').join('\n')}`).join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);':''}
    }
    function _register(address a,string memory symbol,Policy memory p) private {
        require(policies[a].single==0 && p.single>0);
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            IERC20(a).balanceOf(address(this));
        }
        policies[a]=p;
        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view returns(Policy memory){return policies[a];}
    function transferOwnership(address next) external governance {
        require(next!=address(0) && next!=address(this) && next!=owner);
        for(uint8 j=0;j<=uint8(Role.Rebalancer);j++) require(!roles[Role(j)][next]);
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external {
        require(msg.sender==pendingOwner);
        owner=msg.sender;
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function _role(Role r,address a,bool yes) private {
        require(a!=address(0) && a!=address(this) && roles[r][a]!=yes);
        if(yes){
            require(a!=owner && a!=pendingOwner);
            for(uint8 j=0;j<=uint8(Role.Rebalancer);j++) require(!roles[Role(j)][a]);
        }
        roles[r][a]=yes;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return roles[Role.Operator][a];}
    function isOperator(address a) external view returns(bool){return roles[Role.Operator][a];}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return roles[Role.Depositor][a];}
    function pause() external {require(!paused && (roles[Role.Guardian][msg.sender] || msg.sender==owner)); paused=true; emit Halt(msg.sender,true);}
    function unpause() external governance {require(paused);paused=false;emit Halt(msg.sender,false);}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(policies[a].single!=0 && bps<=MAX_FEE && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        books[a].earned+=fee;
        books[a].revenue+=fee;
        earnedByModule[a][module]+=fee;
        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function collectFee(address a,bytes32 module,bytes32 id,uint256 gross) external ${native?"payable ":""}live nonReentrant {
        require(module!=TURBO && id!=0 && policies[a].deposit);
        bytes32 key=keccak256(abi.encode(a,module,msg.sender,id));
        require(!usedProof[key]);
        usedProof[key]=true;
        uint256 n=gross*feeBps[a][module]/10000;
        _pull(a,n);
        _earn(a,module,key,n);
    }
    function _balance(address a,address who) private view returns(uint256) {
        return ${native?"a==address(0)?who.balance:":""}IERC20(a).balanceOf(who);
    }
    function getVaultBalance(address a) public view returns(uint256){
        require(policies[a].single>0);
        return _balance(a,address(this));
    }
    function _free(address a,uint256 floor) private view returns(uint256){
        Book storage b=books[a];
        uint256 held=getVaultBalance(a);
        uint256 committed=b.locked+b.retained+b.revenue+floor;
        return held>committed?held-committed:0;
    }
    function getAvailableLiquidity(address a) public view returns(uint256){return _free(a,policies[a].minimum);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=books[a];
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view returns(bool){return _free(a,0)<=policies[a].emergency;}
    function _pull(address a,uint256 n) private {
        require(n!=0 && n<=policies[a].single);
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=getVaultBalance(a);
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(getVaultBalance(a)==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=policies[a];
        require(to!=address(this) && to!=address(0) && n>0 && n<=p.single);
        require((dailyOut[a][block.timestamp/1 days]+=n)<=p.daily);
        uint256 beforeBalance=getVaultBalance(a);
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            uint256 beforeTo=_balance(a,to);
            IERC20(a).safeTransfer(to,n);
            require(_balance(a,to)==beforeTo+n);
        }
        require(getVaultBalance(a)+n==beforeBalance);
    }
    function _deposit(address a,uint256 n) private only(Role.Depositor) live nonReentrant {
        require(policies[a].deposit);
        _pull(a,n);
        books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    function _withdraw(address a,uint256 n) private governance live nonReentrant {
        require(policies[a].withdraw && n<=getAvailableLiquidity(a));
        books[a].withdrawn+=n;
        _push(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function withdrawRevenue(address a,uint256 n) external governance live nonReentrant {
        require(policies[a].withdraw);
        books[a].revenue-=n;
        _push(a,owner,n);
        emit RevenuePaid(a,n);
    }
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) live nonReentrant {
        require(policies[a].withdraw && destinations[to] && n<=_free(a,policies[a].target));
        books[a].withdrawn+=n;
        _push(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function intent(bytes32 id) external view returns(Intent memory){return intents[id];}
    function authorize(bytes32 id,address a,address to,uint256 gross,uint32 source,uint256 deadline,bytes32 origin) external only(Role.Admin) live nonReentrant {
        require(id!=0 && intentState[id]==State.None && origin!=0 && !usedOrigin[origin]);
        require(to!=address(0) && to!=address(this) && deadline>block.timestamp && deadline<=block.timestamp+MAX_LIFETIME);
        require(policies[a].fulfill && gross>0 && gross<=policies[a].maxPayment);
        ${c.cctp?'if(a==USDC) require(source==SOURCE);':''}
        usedOrigin[origin]=true;
        uint256 fee=gross*feeBps[a][TURBO]/10000;
        intents[id]=Intent(a,to,gross,fee,gross-fee,source,block.chainid,deadline,origin,0,false);
        intentState[id]=State.Created;
        emit IntentCreated(id,to,a,gross);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) live nonReentrant {
        Intent storage i=intents[intentId];
        require(intentState[intentId]==State.Created && !i.locked && block.timestamp<=i.deadline);
        require(i.asset==asset && i.gross==amount && amount<=getAvailableLiquidity(asset));
        Book storage b=books[asset];
        require(b.locked+b.pending+amount<=policies[asset].exposure);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external nonReentrant {
        Intent storage i=intents[intentId];
        require(intentState[intentId]==State.Created && i.asset==asset && i.gross==amount);
        require(msg.sender==owner || roles[Role.Admin][msg.sender] || block.timestamp>i.deadline);
        if(i.locked){
            books[asset].locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        intentState[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) live nonReentrant {
        Intent storage i=intents[id];
        require(intentState[id]==State.Created && i.locked && block.timestamp<=i.deadline);
        require(i.asset==a && i.gross==gross && i.fee==fee && i.beneficiary==to);
        Policy storage p=policies[a];
        Book storage b=books[a];
        require(getVaultBalance(a)>=b.locked+b.retained+b.revenue+p.minimum);
        require((dailyPaid[a][block.timestamp/1 days]+=gross)<=p.dailyPayments);
        require((b.pending+=gross)<=p.maxPending);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;
        intentState[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}
