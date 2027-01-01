// A non-custodial verifier. There is no path from this component to an asset transfer.
export function quorum(c){
 return `
    mapping(address=>bool) public verifier;
    mapping(uint256=>address) public emitter;
    uint256 public threshold=${c.quorum};
    uint256 public count=${c.verifiers.length};
    mapping(bytes32=>uint256) public limit;${c.unlimited?'\n    mapping(bytes32=>bool) public hasLimit;':''}
    mapping(bytes32=>uint256) public exposure;
    mapping(bytes32=>uint256) private orderFeeVersion;
    mapping(bytes32=>bytes32) public reservedNonce;
    mapping(bytes32=>bytes32) public approval;
    bytes32 public controlReceipt;
    event Verifiers(address indexed oldKey,address indexed newKey,uint256 quorum);
    event ScopeLimit(bytes32 indexed scope,uint256 previous,uint256 current);
    event RecoveryApproved(bytes32 indexed id,address indexed from,uint256 amount,bytes32 provenance);
    function _policy() private {
        IReview(vault).consumeChange(msg.sender,keccak256(msg.data),msg.sig==this.rotate.selector);
    }
    function _record() private {
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
    }
    modifier policy(){_policy();_;_record();}
    function updateRisk(address a,uint256[10] calldata x) external policy {
${c.unlimited?'':'        for(uint256 j=0;j<10;j++)require(x[j]<=type(uint128).max);'}
        require(x[7]>0 && x[8]>0 && x[9]>=x[8]);
        if(!IReview(vault).closed(a)){
            require(x[2]<=x[0] && x[0]<=x[1]);
            require(x[3]>=x[4] && x[4]>=x[5] && x[6]>=x[5] && x[9]>=x[5]);
        }
        IReview(vault).applyRisk(a,x);
    }
    function rotate(address previous,address next,uint256 quorum) external policy {
        if(previous!=address(0)){require(verifier[previous]);verifier[previous]=false;--count;}
        if(next!=address(0)){
            require(!verifier[next] && next!=previous && IReview(vault).independent(next));
            verifier[next]=true;++count;
        }

        require(quorum>=2 && quorum<=count && count<=8);
        threshold=quorum;
        emit Verifiers(previous,next,quorum);
    }
    function setScope(address asset,uint8 kind,bytes32 key,uint256 cap) external policy {
${c.unlimited?`        require(kind<3 && key!=0);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope],cap);
        hasLimit[scope]=true;
        limit[scope]=cap;
`:`        require(kind<3 && cap<=type(uint128).max);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope]==0?type(uint256).max:limit[scope]-1,cap);
        limit[scope]=cap+1;
`}    }
    function approveRecovery(bytes32 id,address from,uint256 amount,bytes32 provenance) external policy {
        require(from!=address(0) && amount!=0 && provenance!=0 && orders[id][0]!=0);
        approval[id]=keccak256(abi.encode(from,amount,provenance));
        emit RecoveryApproved(id,from,amount,provenance);
    }
    function recover(bytes32 id,address from,uint256 n,bytes32 provenance) external onlyVault {
        require(approval[id]==keccak256(abi.encode(from,n,provenance)));
        delete approval[id];
    }
    function _reserve(Order memory o,uint256 cap,bool add) private {
        bytes32[3] memory keys=[o.application,bytes32(o.sourceChain),bytes32(uint256(uint160(o.operator)))];
        for(uint8 i=0;i<3;i++){
            bytes32 scope=keccak256(abi.encode(o.asset,i,keys[i]));
            if(add){
                uint256 ceiling=limit[scope];
                require((exposure[scope]+=o.gross)<=(${c.unlimited?'hasLimit[scope]?ceiling:cap':'ceiling==0?cap:ceiling-1'}));
            }else exposure[scope]-=o.gross;
        }
    }
    function release(bytes32 id,bool paid) external onlyVault {
        Order memory o=_readOrder(id);
        _reserve(o,0,false);
        ${c.cctp?'registry.release(id);':'_source(o,false);'}
        if(paid){
            receipts[keccak256(abi.encode(TURBO,id,vault))].received=o.fee;
            earnedByModule[o.asset][TURBO]+=o.fee;
        }
    }
${c.cctp?'':`    function _verifyQuorum(bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(threshold+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous;
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && verifier[current]);
            previous=current;
        }
    }`}`;
}
