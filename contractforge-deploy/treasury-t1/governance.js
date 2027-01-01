import {registry} from './registry.js';
import {governanceLimits} from './limits.js';
import {controlMethods} from './methods.js';
// No arbitrary self-execution. Only named governance actions can mutate the policy.
export function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function evidence() external view returns(address);
    function independent(address account) external view returns(bool);
    function verifier(address account) external view returns(bool);
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings, DepositSource${c.arc?'':', PairVault'} }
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
    function treasuryAuthority() external pure returns(bytes32){return keccak256("${c.authority}");}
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
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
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

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    // Constructor has no paired Vault and cannot remove an existing member.
    // Avoid embedding the entire live roster / removal path in initcode.
    function _founder(address who) private {
        require(who!=address(0) && who!=address(this) && who!=guardian && !signer[who]);
        members.push(who);
        signer[who]=true;
        ++count;
        emit Membership(who,true);
    }
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _founder('+a+');').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18${c.unlimited?'':','+c.hardMax+','+c.hardDaily});
${c.tokens.map(t=>'        _asset('+(c.unlimited?t.slice(0,4):t).join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+(c.unlimited?t.slice(0,4):t).join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    // Bounded by the 32 signer limit. Check both directions at binding,
    // migration, and every privileged change to either roster.
    address[] private members;
    address public pairedVault;
    // The roster commitment remains stable during a selector approval.
    function governanceProfile() external view returns(bytes32) {
        return keccak256(abi.encode(block.chainid,members,guardian,threshold,DELAY,TTL));
    }
    ${c.arc?'':'event Paired(address indexed vault);'}
    function _separate(address who) private view {
        address b=pairedVault;
        if(b==address(0) || ITreasuryTarget(b).owner()!=address(this))return;
        require(ITreasuryTarget(b).independent(who));
        require(!ITreasuryTarget(ITreasuryTarget(b).evidence()).verifier(who));
    }
    function _checkRoster() private view {
        _separate(guardian);
        for(uint256 j=0;j<members.length;++j)_separate(members[j]);
    }
    function _track(address a,bool yes) private {
        if(yes){
            _separate(a);
            members.push(a);
        }else{
            for(uint256 i=0;i<members.length;++i)if(members[i]==a){
                members[i]=members[members.length-1];members.pop();return;
            }
            revert();
        }
    }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        _track(a,yes);
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
        // Packed selector / argument count records. No caller-provided table or arbitrary selector.
        bytes memory table=hex"${Object.entries(controlMethods(c.unlimited)).map(([sig,n])=>ethers.utils.id(sig).slice(2,10)+n.toString(16).padStart(2,'0')).join('')}";
        for(uint256 i=0;i<table.length;i+=5){
            bytes4 key;
            assembly ("memory-safe") { key:=shl(224,mload(add(add(table,4),i))) }
            if(k==key)return 4+32*uint256(uint8(table[i+4]));
        }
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
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(${c.arc?'':'action==Action.PairVault || '}action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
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
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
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
        ${c.arc?`if(k==bytes4(keccak256("bindVault(address)"))){
            require(a==address(directory) && pairedVault==address(0));
            pairedVault=user;
            _checkRoster();
        }else `:''}if(k==bytes4(keccak256("acceptOwnership()")) && pairedVault==address(0)){
            pairedVault=a;
            _checkRoster();
        }else if(k==bytes4(keccak256("acceptOwnership()"))){require(a==pairedVault);_checkRoster();}
        if(pairedVault!=address(0) && (k==bytes4(keccak256("setRole(uint8,address,bool)")) ||
            k==bytes4(keccak256("addOperator(address)")) || k==bytes4(keccak256("addAuthorizedDepositor(address)")) ||
            k==bytes4(keccak256("rotate(address,address,uint256)"))))_checkRoster();
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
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
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("review(bytes32,bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(${c.arc?'':'k==Action.PairVault || '}k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); _separate(a); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}
