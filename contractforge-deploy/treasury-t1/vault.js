import {controls} from './control.js';
import {fees} from './fees.js';
import {evidence} from './evidence.js';
import {settlement} from './settlement.js';

export function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=JSON.stringify(a.fees.map(([module])=>module));
    // The fee ceiling is 2000 bps. Each of at most 16 rates fits in 12 bits.
    const packed=a.fees.reduce((word,[,bps],i)=>word|(BigInt(bps)<<BigInt(i*12)),0n);
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    if(c.unlimited)limits[7]=a.withdrawal;
    const flags=a.values.slice(0,4).reduce((n,x,i)=>n+(Number(x)*256**i),0);
    const words=[a.values[4],...limits].map(n=>BigInt(n).toString(16));
    const width=Math.ceil(Math.max(...words.map(x=>x.length))/2);
    const bytes=words.map(x=>x.padStart(width*2,'0')).join('');
    return `        _register(${a.token},"${a.symbol}",${flags},${c.unlimited?'':a.structural+','}hex"${bytes}");
        _fees${rates.get(key).index}(${a.token},${packed});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        ${c.unlimited?'bool enrolled;':'uint256 single;'}
        uint256[10] limits;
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
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bytes32 private successorHash;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 public constant MAX_FEE = ${c.absoluteFee};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    // Both ledgers use the same immutable clock. A policy change never erases buckets.
    function _consume(mapping(uint256=>uint256) storage ledger,uint256 n,uint256 cap) private {
        ${c.rolling?`uint256 h=block.timestamp/1 hours;
        uint256 total=n;
        for(uint256 j=0;j<=24 && j<=h;++j)total+=ledger[h-j];
        require(total<=cap);
        ledger[h]+=n;`:`require((ledger[block.timestamp/1 days]+=n)<=cap);`}
    }
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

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

    // Share typed lookups across entry points without changing the public mapping getters or slots.
    function _policy(address a) private view returns(Policy storage p){return policies[a];}
    function _book(address a) private view returns(Book storage b){return _books[a];}
    function _resolution(bytes32 id) private view returns(Reconciliation storage r){return _progress[id];}
    function _intent(bytes32 id) private view returns(Intent storage i){return intents[id];}
    function _hasRole(Role r,address a) private view returns(bool){return roles[r][a];}
    function _closed(address a) private view returns(bool){return closed[a];}
    function _statusOf(bytes32 id) private view returns(State){return _state[id];}
    function _onlyEvidence() private view {require(msg.sender==address(evidence));}
    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(_hasRole(role,msg.sender));}
    modifier only(Role role){ _checkRole(role); _; }
    // These fixed-size tuples have no dynamic offsets. Read only the documented
    // slots, writing the ABI result directly to fresh memory. No storage writes.
    function books(address a) external view stable returns(Book memory){
        Book storage b=_book(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,9) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(b.slot,j)))}
            return(out,288)
        }
    }
    function intentState(bytes32 id) external view stable returns(State){return _statusOf(id);}
    // Constructor admits distinct members only. Live rotation retains epoch invalidation.
    function _initialRole(Role r,address a) private {
        _eligible(a);
        occupied[a]=1;
        roles[r][a]=true;
        ++permissionEpoch;
        emit Permission(r,a,true);
        if(r==Role.Operator)emit OperatorAdded(a);
    }
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?c.owner:''});
        owner=${c.owner};
        ${c.linked||c.cctp||c.unlimited?'require(IAuthority(owner).treasuryAuthority()==keccak256("'+c.authority+'"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _initialRole(Role.'+k+','+v+');').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset,uint256 table) private {
${entries.map(([k],i)=>'        _rate(asset,keccak256("'+k+'"),(table>>'+(12*i)+')&4095);').join('\n')}
    }`).join('\n')}
    // Each of the ten limits occupies the same minimal width within this asset.
    function _register(address a,string memory symbol,uint32 flags,${c.unlimited?'':'uint256 ceiling,'}bytes memory encoded) private {
        Policy storage p=policies[a];
        require(${c.unlimited?'!p.enrolled':'p.single==0 && ceiling>0'});
        ${c.unlimited?'p.enrolled=true;':'p.single=ceiling;'}
        // Only generated canonical booleans. Keep enrollment above byte 3.
        p.decimals=uint8(flags);
        p.deposit=uint8(flags>>8)!=0;
        p.withdraw=uint8(flags>>16)!=0;
        p.fulfill=uint8(flags>>24)!=0;
        uint256 width=encoded.length/10;
        require(width!=0 && width<=32 && width*10==encoded.length);
        for(uint256 i=0;i<10;++i){
            // Load a word ending at the last byte of this element, overlapping
            // only the length or earlier bytes. Width 32 keeps every bit.
            uint256 word;
            assembly ("memory-safe") {word:=mload(add(encoded,mul(add(i,1),width)))}
            p.limits[i]=word & (type(uint256).max >> ((32-width)*8));
        }
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            _rawBalance(a,address(this));
        }

        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view stable returns(Policy memory){
        Policy storage p=_policy(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            let flags:=sload(p.slot)
${c.unlimited?`            // Five packed bytes including enrollment, followed by ten full limit slots.
            for {let j:=0} lt(j,5) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            for {let j:=1} lt(j,11) {j:=add(j,1)} {mstore(add(out,mul(add(j,4),32)),sload(add(p.slot,j)))}
`:`            // decimals, deposit, withdraw and fulfill occupy one byte each.
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            // structural single and ten uint256 limits
            for {let j:=1} lt(j,12) {j:=add(j,1)} {mstore(add(out,mul(add(j,3),32)),sload(add(p.slot,j)))}
`}            return(out,480)
        }
    }
    function _verifier(address a) private view returns(bool){return evidence.verifier(a);}
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !_verifier(a));
    }
    ${c.cctp||c.linked||c.unlimited?'function _successor(address next,bool accept) private {evidence.checkSuccessor(next,accept);}':''}
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        ${c.cctp||c.linked||c.unlimited?'_successor(next,false);':'if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("'+c.authority+'"));'}
        successorHash=next.codehash;
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && msg.sender.codehash==successorHash && !_verifier(msg.sender));
        ${c.cctp||c.linked||c.unlimited?'_successor(msg.sender,true);':''}
        owner=msg.sender;
        _advance();_receipt();
        _clearPending();
    }
    function _clearPending() private {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        ++permissionEpoch;
        _clearPending();
    }
    function _role(Role r,address a,bool yes) private {
        require(_hasRole(r,a)!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function isOperator(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return _hasRole(Role.Depositor,a);}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single!=0'} && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        Book storage ledger=_book(a);
        ledger.earned+=fee;${c.unlimited?'\n        require(ledger.retained<=type(uint256).max-ledger.earned);':''}
        ledger.revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _rawBalance(address a,address who) private view returns(uint256){
        return IERC20(a).balanceOf(who);
    }
    function _checkToken(address a) private view {
        if(a!=address(0))require(a.codehash==tokenHash[a] && IMetadata(a).decimals()==_policy(a).decimals);
    }
    function _held(address a) private view returns(uint256){
        return _balance(a,address(this));
    }
    function _balance(address a,address who) private view returns(uint256) {
        _checkToken(a);
        return ${native?"a==address(0)?who.balance:":""}_rawBalance(a,who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single>0'});
        return _held(a);
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_book(a);
        uint256 held=_capital[a];
${c.unlimited?`        uint256 committed=b.locked+b.retained+b.revenue+escrowed[a]+surplus[a];
        if(_held(a)<held || held<committed || held-committed<floor)return(false,0);
        return(true,held-committed-floor);
`:`        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_held(a)<held || held<committed)return(false,0);
        return(true,held-committed);
`}    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,_policy(a).limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_book(a);
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=_policy(a).limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0${c.unlimited?'':' && n<=_policy(a).single'});
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_held(a);
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_held(a)==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=_policy(a);
        require(to!=address(this) && to!=address(0) && n>0${c.unlimited?'':' && n<=p.single'});
        _consume(dailyOut[a],n,p.limits[9]);
        uint256 beforeBalance=_held(a);
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n,beforeBalance);
        }
        ${native?'if(a==address(0))require(address(this).balance+n==beforeBalance);else ':''}_checkToken(a);
    }
    function _tokenOut(address a,address to,uint256 n,uint256 beforeFrom) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=_rawBalance(a,to);

        t.safeTransfer(to,n);
        require(_rawBalance(a,to)==beforeTo+n && _rawBalance(a,address(this))+n==beforeFrom);
    }
    function _checkDeposit(address a,uint256 n) private view {Policy storage p=_policy(a);require(p.deposit && n<=p.limits[7]);}
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        _checkDeposit(a,n);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    // Unsolicited inflows never enter free capital, even before observation.
    function quarantine(address a) external view stable returns(uint256){
        uint256 held=_held(a);
        return held>_capital[a]?held-_capital[a]:0;
    }
    event Attributed(address indexed asset,bytes32 indexed key,uint256 amount);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        Policy storage p=_policy(a);
        require((p.deposit || _closed(a)) && n>0 && n<=p.limits[7]);
        if(excess)surplus[a]-=n;
        else {
            bytes32 key=evidence.takeCredit(a,n);
            _use(key);
            _capital[a]+=n;
            emit Attributed(a,key,n);
        }
        require(_held(a)>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && ${c.unlimited?'!_policy(a).enrolled':'_policy(a).single==0'} && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n,_rawBalance(a,address(this)));
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdrawal(address a,uint256 n) private view {
        require(_policy(a).withdraw && n<=_policy(a).limits[8]);
    }
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        _withdrawal(a,n);require(n<=_free(a,_policy(a).limits[0]));
        _returnCapital(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        _withdrawal(a,n);require(!_closed(a) && destinations[to] && n<=_free(a,_policy(a).limits[1]));
        _returnCapital(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function _returnCapital(address a,address to,uint256 n) private {
        _book(a).withdrawn+=n;
        _push(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){
        Intent storage i=_intent(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            // Two full address slots, four uints, proof, packed locked/operator, epoch.
            for {let j:=0} lt(j,7) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(i.slot,j)))}
            let pair:=sload(add(i.slot,7))
            mstore(add(out,224),and(pair,1))
            mstore(add(out,256),and(shr(8,pair),sub(shl(160,1),1)))
            mstore(add(out,288),sload(add(i.slot,8)))
            return(out,320)
        }
    }
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external stable returns(uint256 cap,uint256 version){
        _onlyEvidence();require( _statusOf(id)==State.None);
        Policy storage p=_policy(asset);
        Intent storage i=_intent(id);
        intents[id].asset=asset;i.beneficiary=to;i.gross=gross;i.fee=fee;
        i.net=gross-fee;i.deadline=deadline;i.operator=operator;i.epoch=generation;
        require(deadline<=block.timestamp+lifetime);
        if(operator==address(0)){
            _active(256);
            require(${c.unlimited?'p.enrolled':'p.single!=0'});
            _state[id]=State.Failed;
            emit IntentFailed(id,"recovery");
            return(0,0);
        }
        _active(1);
        require(p.fulfill && gross<=p.limits[5]);
        // Evidence validates exact application terms. Retain an independent upper bound here.
        require(fee<=${c.unlimited?'gross/10000*feeLimit+(gross%10000)*feeLimit/10000':'gross*feeLimit/10000'});
        outstanding[asset]++;
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function _release(bytes32 id,address a,bool paid) private {
        evidence.release(id,paid);
        outstanding[a]--;
    }
    function _created(bytes32 id,address asset,uint256 amount) private view returns(Intent storage i){
        i=_intent(id);
        require(_statusOf(id)==State.Created && i.asset==asset && i.gross==amount);
    }
    function _operator(Intent storage i) private view {
        require(i.operator==msg.sender && i.epoch==generation && block.timestamp<=i.deadline);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        _operator(i);
        require(!i.locked && amount<=_free(asset,_policy(asset).limits[0]));
        Book storage b=_book(asset);
        require(b.locked+b.pending+amount<=_policy(asset).limits[3]);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        require(msg.sender==owner || _hasRole(Role.Admin,msg.sender) || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _book(asset).locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        _release(intentId,asset,false);
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=_created(id,a,gross);
        _operator(i);
        require(i.locked && i.fee==fee && i.beneficiary==to);
        Policy storage p=_policy(a);
        Book storage b=_book(a);
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        _consume(dailyPaid[a],gross,p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;${c.unlimited?`
        // Reserve counter headroom for every pending reimbursement and fee.
        require(b.pending<=type(uint256).max-b.reimbursed && b.retained<=type(uint256).max-b.earned);`:''}
        _progress[id].paidAt=block.timestamp;
        _resolution(id).status=Resolution.Due;
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}
