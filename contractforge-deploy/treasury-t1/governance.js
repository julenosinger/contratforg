import {methods} from './methods.js';
// No arbitrary self-execution. Only named governance actions can mutate the policy.
export function governance(c) {
  return `
interface ITreasuryTarget {
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("ContractForge Governance V2");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    constructor() {
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _member('+a+', true);').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily});
${c.tokens.map(t=>'        _asset('+t.join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+t.join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    function _asset(address a,uint256 one,uint256 day) private {
        require(!accepted[a] && one > 0 && day >= one);
        if (a != address(0)) {
            require(a.code.length > 0);
            IERC20(a).balanceOf(address(this));
            tokenCode[a]=a.codehash;
        }
        accepted[a]=true;
        maximum[a]=one;
        daily[a]=day;
    }
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && j+3<code.length && uint8(code[j+1])==0xa2 &&
               uint8(code[j+2])==0x64 && j+1+2+uint8(code[code.length-1])==code.length)break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
${Object.entries(methods).map(([sig,n])=>'        if(k==bytes4(keccak256("'+sig+'")))return '+(4+32*n)+';').join('\n')}
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Route || action==Action.Call)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _charge(address a,uint256 amount) private {
        require(accepted[a] && amount>0 && amount<=maximum[a]);
        require((spent[a][block.timestamp/1 days]+=amount)<=daily[a]);
    }
    function _send(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        _charge(a,n);
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {
            require(a.codehash==tokenCode[a]);
            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
        emit Payment(a,to,n);
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(target.stops()==0);
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            require(!paused && a.codehash==proposedCode[id]);
            require(ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else {
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}
