import {sources} from './sources.js';
import {routes,service,pairs,destination} from './routes.js';

export const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
export const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
export const registryInterface=c=>`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function governor() external view returns(address);
    function checkSuccessor(address vault,address next,bool accept) external returns(bytes32 reviewed);
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external returns(bool historical);
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
    function historical(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
// Both directory and standalone profiles use this exact handover predicate.
export function successor(directory){
 return `
    mapping(bytes32=>bool) private endorsed;
    event Endorsed(bytes32 indexed digest);
    function _subject(address next) private view returns(bytes32 key){
        address b=${directory?'authorityVault':'vault'};
        ${directory?'IVaultLink':'IReview'} v=${directory?'IVaultLink':'IReview'}(b);
        address old=v.owner();
        ${directory?'IGovernanceProfile':'ICandidate'} candidate=${directory?'IGovernanceProfile':'ICandidate'}(next);
        require(next.code.length>0 && v.stops()&63==63);
        require(candidate.DELAY()>=${directory?'IGovernanceProfile':'ICandidate'}(old).DELAY());
        require(candidate.treasuryAuthority()==${directory?'IGovernanceProfile':'ICandidate'}(old).treasuryAuthority());
        require(candidate.threshold()>=2 && candidate.threshold()<=candidate.count() && candidate.count()<=32 && !candidate.paused());
        return keccak256(abi.encode("handover",block.chainid,b,old,next,next.codehash,v.permissionEpoch(),candidate.governanceProfile()));
    }
    // The report is scheduled by the outgoing multisig. A separate financial
    // quorum and Admin attest its exact post-review digest before nomination.
    function endorsement(address next) public view returns(bytes32){
        bytes32 key=_subject(next);
        bytes32 report=${directory?'IEvidenceLink(IVaultLink(authorityVault).evidence()).reviews(key)':'reviews[key]'};
        require(report!=0);
        return keccak256(abi.encode("ContractForge handover 4.8",address(this),key,report));
    }
    function endorse(address next,bytes calldata signatures) external {
        bytes32 d=endorsement(next);
        ${directory?`IVaultLink v=IVaultLink(authorityVault);
        require(v.roles(0,_verify(v.evidence(),d,signatures)));`:'require(_role(0,_verifyQuorum(d,signatures)));'}
        endorsed[d]=true;
        emit Endorsed(d);
    }
    function _approved(address next,bool accept) private returns(bytes32) {
        bytes32 d=endorsement(next);
        require(endorsed[d]);
        if(accept)delete endorsed[d];
        return _subject(next);
    }`;
}
export const candidateProfile=`
    function governanceProfile() external view returns(bytes32);
    function treasuryAuthority() external view returns(bytes32);
    function DELAY() external view returns(uint256);`;

export function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface IGovernanceProfile {
    ${candidateProfile}
    function threshold() external view returns(uint256);
    function count() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IVaultLink {
    function permissionEpoch() external view returns(uint256);
    function stops() external view returns(uint256);
    function roles(uint8,address) external view returns(bool);
    function owner() external view returns(address);
    function evidence() external view returns(address);
}
interface IEvidenceLink {
    function reviews(bytes32 key) external view returns(bytes32);
    function registry() external view returns(address);
    function vault() external view returns(address);
}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    ${sources(true,true)}
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {${c.amountType} cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;bool isolated;uint256 gross;uint256 firstCircle;mapping(uint32=>Revision) revisions;mapping(uint32=>bytes32) managerPin;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private founder;
    address public authorityVault;
    bytes32 private authorityCode;
    bytes32 private vaultCode;
    event AuthorityBound(address indexed vault, address indexed governance, bytes32 fingerprint);
    // Only a governed, one-time opt-in can anchor registry admission to a Vault.
    // Resolve the current owner on every admission, including after migration.
    ${successor(true)}
    function governor() public view returns(address current){
        if(authorityVault==address(0))return founder;
        require(authorityVault.codehash==vaultCode);
        current=IVaultLink(authorityVault).owner();
        require(current.codehash==authorityCode);
    }
    function bindVault(address vault) external {
        require(authorityVault==address(0) && msg.sender==founder && IVaultLink(vault).owner()==founder);
        address e=IVaultLink(vault).evidence();
        require(seeded[e] && IEvidenceLink(e).vault()==vault && IEvidenceLink(e).registry()==address(this));
        authorityVault=vault;
        vaultCode=vault.codehash;
        authorityCode=msg.sender.codehash;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit AuthorityBound(vault,msg.sender,authorityCode);
        delete founder;
    }
    function checkSuccessor(address vault,address next,bool accept) external returns(bytes32 reviewed) {
        require(vault==authorityVault && vault!=address(0) && next.code.length!=0);
        require(next!=governor() && IVaultLink(vault).evidence()==msg.sender);
        require(IGovernanceProfile(next).threshold()>=IGovernanceProfile(governor()).threshold() && IGovernanceProfile(next).count()>=IGovernanceProfile(next).threshold());
        require(!IGovernanceProfile(next).paused());
        if(next.codehash!=authorityCode)reviewed=_approved(next,accept);
        // Only this Vault's original Evidence can advance the pin during atomic acceptance.
        if(accept){
            authorityCode=next.codehash;
            emit AuthorityBound(vault,next,authorityCode);
        }
    }
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        // Explicit unsupported families, USYC-only BNB, Arc destination and CCTP broadcast domain.
        require(domain!=4 && domain!=5 && domain!=8 && domain!=9 && domain!=17 && domain!=25 && domain!=26 && domain!=27 && domain!=type(uint32).max);
        require(networks[domain].chain==0 && networks[domainOf[chain]].chain!=chain && !chainUsed[chain] && chain!=0 && chain!=56 && chain!=97);
        require(messenger==TM && transmitter==${check(usdc.transmitter)});
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view returns(bytes32){
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        address manager=ICircleTokens(SERVICE).resolveTokenManager(p.tokenId);
        require(manager.code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
        return keccak256(abi.encode(manager,manager.codehash,SERVICE.codehash));
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event LateReceiptPolicy(address indexed evidence,uint32 indexed domain,address indexed asset,bool isolated);
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    function _standard(uint32 d,uint256 chain,address token,bool fast) private {
        _network(d,chain,token,TM,${check(usdc.transmitter)},fast);
    }
    function _network(uint32 d,uint256 chain,address token,address messenger,address transmitter,bool fast) private {
        domainOf[chain]=d;
        networks[d]=Network(chain,token,messenger,transmitter,fast);
    }
    function _pair(uint32 d,address a,address source,bytes32 id,uint8 precision) private {
        assets[d][a]=Pair(source,id,precision);
    }
    constructor(){
        require(block.chainid==destinationChain);
        founder=msg.sender;
        uint256[${routes(c.chain===5042?5042002:5042).length+2}] memory known=[uint256(5042),5042002,${routes(c.chain===5042?5042002:5042).map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>check(r.messenger)===check(usdc.messenger)&&check(r.transmitter)===check(usdc.transmitter)?'        _standard('+[r.domain,r.chain,check(r.token),r.fast].join(',')+');':'        _network('+[r.domain,r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        _pair('+[p.domain,check(p.token),check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function isolated(address evidence,uint32 d,address asset) external view returns(bool){return lanes[evidence][d][asset].isolated;}
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender]${c.unlimited?'':' && cap<=type(uint128).max'} && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,${c.unlimited?'cap':'uint128(cap)'},0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && action<=5);
        // Retirement is terminal for starts. A separate delayed vote can restore
        // late receipt handling without ever reopening authorizations.
        if(l.state==4){
            require(cap==0 && !fast && (action==3 || (action==5 && l.isolated)));
            l.isolated=action==3;
            emit LateReceiptPolicy(msg.sender,d,a,l.isolated);
            return;
        }
        require(action!=5);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){
                require(p.token!=address(0));
                if(version==0)l.firstCircle=++policySequence;
                l.managerPin[version+1]=_resolve(a,p);
            }
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            if(action==3 || action==1)l.isolated=action==3;
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external returns(bool historical) {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            historical=_source(o,true);
            uint32 known=domainOf[o.sourceChain];
            if(networks[known].chain==o.sourceChain){
                require(o.source==known);
                if(l.version!=0){
                    // Escrow only. No exposure and no authority to receive a Circle message.
                    // Source must predate the first lane. A legacy emitter is constructor-bound.
                    require(o.operator==address(0) && l.firstCircle!=0);
                    if(o.payloadHash!=0)require(sourceBirth[o.payloadHash]!=0 && sourceBirth[o.payloadHash]<l.firstCircle);
                    return true;
                }
            }
            return historical;
        }
        Revision storage v=l.revisions[o.routeVersion];
        require(o.sourceChain==n.chain && !l.isolated);
        if(o.operator==address(0))require(v.activated!=0);
        else {
            require(l.state==1 && l.version==o.routeVersion);
            require((l.gross+=o.gross)<=v.cap);
        }
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            if(o.operator!=address(0))require(l.managerPin[o.routeVersion]==_resolve(o.asset,p));
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        if(o.routeVersion==0)_source(o,false);
        else lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        return _validate(id,m,vault,false);
    }
    function historical(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        return _validate(id,m,vault,true);
    }
    function _validate(bytes32 id,bytes calldata m,address vault,bool past) private view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && !l.isolated && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        // Only a settled external mint can carry the legacy unbound caller.
        require(bytes32(m[108:140])==_word(vault) || (past && bytes32(m[108:140])==0));
        bytes32 pin;
        if(past)pin=keccak256(abi.encode(l.revisions[o.routeVersion].identity,l.version,l.state,
            TM.codehash,SERVICE.codehash,address(${check(usdc.transmitter)}).codehash));
        if(o.asset!=USD){
            bytes32 live=_resolve(o.asset,assets[o.source][o.asset]);
            if(past)pin=keccak256(abi.encode(pin,l.managerPin[o.routeVersion],live));
            else require(l.managerPin[o.routeVersion]==live);
            require(bytes32(m[76:108])==_word(SERVICE));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,past?pin:_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(past || expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,pin);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        return _verify(msg.sender,d,sig);
    }
    function _verify(address origin,bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(ISignedOrigin(origin).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(origin).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}
