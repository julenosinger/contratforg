// Only an independently signed Order can reserve a non-Circle source.
// Arc stores policy on the existing directory to avoid duplicating code in Vault initcode.
export function sources(directory,arc){
 return `
    struct Source {
        address emitter;
        address token;
        bytes32 service;
        bytes32 review;
        uint256 cap;
        bytes32 commitment;
    }
    mapping(uint256=>bool) public scopedChain;
    mapping(bytes32=>uint32) public sourceVersion;
    mapping(bytes32=>mapping(uint32=>Source)) public sources;
    mapping(bytes32=>uint256) public sourceExposure;
    mapping(bytes32=>bool) public suspended;
    mapping(bytes32=>uint32) private revisionOf;
    ${directory?`// Sequence numbers order on-chain policies even within the same block.
    uint256 private policySequence;
    mapping(bytes32=>uint256) private sourceBirth;`:''}
    event SourcePolicy(bytes32 indexed key,uint32 indexed version,uint256 chain,address asset,bytes32 application,bytes32 commitment);
    event SourceStopped(bytes32 indexed key,uint32 indexed version,bytes32 reason);

    function _key(uint256 chain,address asset,bytes32 app) private pure returns(bytes32){
        return keccak256(abi.encode(chain,asset,app));
    }
    // Zero cap closes ingress. Existing signed reservations keep the original commitment.
    function configureSource(uint256 chain,address asset,bytes32 app,bytes32 service,address remote,address token,
        uint256 cap,bytes32 review,uint32 previous) external ${directory?'':'policy'} {
        ${directory?`require(msg.sender==governor() && authorityVault!=address(0));
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));`:
        'require(msg.sender.code.length!=0);'}
        require(chain!=0 && chain!=block.chainid && app!=0 && service!=0 && review!=0);
        require(remote!=address(0) && token!=address(0));
        ${arc?'require(asset!=0x3600000000000000000000000000000000000000);':''}
        bytes32 k=_key(chain,asset,app);
        require(previous==sourceVersion[k]);
        scopedChain[chain]=true;
        uint32 version=++sourceVersion[k];
        Source storage p=sources[k][version];
        p.emitter=remote;p.token=token;p.service=service;p.review=review;p.cap=cap;
        p.commitment=keccak256(abi.encode(block.chainid,address(this),k,version,keccak256(msg.data)));
        revisionOf[p.commitment]=version;
        ${directory?'sourceBirth[p.commitment]=++policySequence;':''}
        suspended[k]=false;
        emit SourcePolicy(k,version,chain,asset,app,p.commitment);
    }
    function suspendSource(bytes32 k,bytes32 reason) external {
        ${directory?`require(authorityVault!=address(0) && IVaultLink(authorityVault).roles(1,msg.sender));`:
        'require(IReview(vault).roles(1,msg.sender));'}
        require(sourceVersion[k]!=0 && reason!=0 && !suspended[k]);
        suspended[k]=true;
        ++sourceVersion[k]; // invalidate any expansion proposed before the incident
        emit SourceStopped(k,sourceVersion[k],reason);
    }
    function _source(Order memory o,bool add) private returns(bool historical) {
        bytes32 k=_key(o.sourceChain,o.asset,o.application);
        if(!add){
            ${directory?'if(o.payloadHash!=0)require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
            if(o.payloadHash!=0)sourceExposure[k]-=o.gross;
            return false;
        }
        uint32 version=sourceVersion[k];
        // Historical commitments can only open a reviewed escrow instruction.
        // They cannot grant a reservation, payment or active exposure.
        bool recovery=o.operator==address(0);
        if(recovery && o.payloadHash!=0){
            uint32 prior=revisionOf[o.payloadHash];
            require(prior!=0);
            historical=prior!=version || suspended[k];
            version=prior;
        }
        if(version==0 || (recovery && o.payloadHash==0)){
            require((recovery || !scopedChain[o.sourceChain]) && o.payloadHash==0 && o.emitter!=address(0) && o.emitter==${directory?'ISignedOrigin(msg.sender).emitter(o.sourceChain)':'emitter[o.sourceChain]'});
            return scopedChain[o.sourceChain];
        }
        ${directory?'require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
        Source storage p=sources[k][version];
        require((historical || !suspended[k]) && p.cap!=0 && p.commitment==o.payloadHash && p.emitter==o.emitter && p.token==o.sourceToken);
        if(o.operator!=address(0))require((sourceExposure[k]+=o.gross)<=p.cap);
    }`;
}
