// All UI amounts are strings. Legacy three-column rows are already in base units.
export function governanceLimits(c){
 return `
    mapping(address=>uint256) public recognized;
    mapping(address=>bool) public enabled;
    mapping(address=>uint8) public precision;
${c.unlimited?`    mapping(bytes32=>bool) public recognizedReference;
`:`    mapping(address=>uint256) public absoluteSingle;
    mapping(address=>uint256) public absoluteDay;
    mapping(bytes32=>bool) public recognizedReference;
    mapping(address=>uint256) public hardSingle;
    mapping(address=>uint256) public hardDay;
`}    mapping(address=>bytes32) public fundingVault;
    struct Brake {${c.amountType} one;${c.amountType} day;uint256 until;}
    mapping(address=>Brake) public brake;
    ${c.unlimited?'event OperatingLimits(address indexed asset,uint256 one,uint256 day,bool enabled);':'event Limits(address indexed asset,uint256 one,uint256 day,uint256 hardOne,uint256 hardDaily,bool enabled);'}
    event Restricted(address indexed asset,uint256 one,uint256 day,uint256 until,bytes32 reason);
    event Recognized(address indexed asset,uint256 amount,bytes32 indexed referenceId);
    event Recovered(address indexed asset,address indexed to,uint256 amount);
    event Funding(address indexed vault,address indexed asset,uint256 debited,uint256 credited);
    event Destination(address indexed vault,bytes32 fingerprint);
    function _read(address a) private view returns(uint256){
        if(a==address(0))return address(this).balance;
        require(a.codehash==tokenCode[a] && ITokenDecimals(a).decimals()==precision[a]);
        return IERC20(a).balanceOf(address(this));
    }
    function unreconciled(address a) external view returns(uint256){
        uint256 balance=_read(a);
        return balance>recognized[a]?balance-recognized[a]:0;
    }
    function _set(address a,uint256 one,uint256 day,bool active) private {
        require(accepted[a] && one>0 && one<=day${c.unlimited?'':' && one<=hardSingle[a] && day<=hardDay[a]'});
        maximum[a]=one;daily[a]=day;enabled[a]=active;
        ${c.unlimited?'emit OperatingLimits(a,one,day,active);':'emit Limits(a,one,day,hardSingle[a],hardDay[a],active);'}
    }
    function _asset(address a,uint256 one,uint256 day,uint8 decimals${c.unlimited?'':',uint256 ceiling,uint256 period'}) private {
        require(!accepted[a] && a!=address(this) && fundingVault[a]==0 && scanned[a]==0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        if(a!=address(0)){
            require(a.code.length!=0);
            uint8 actual=ITokenDecimals(a).decimals();
            require(actual<=36 && (decimals==255 || actual==decimals));
            precision[a]=actual;
            tokenCode[a]=a.codehash;
            _read(a);
        }else precision[a]=18;
${c.unlimited?'':`        require(ceiling<=period && period<=type(uint128).max);
        absoluteSingle[a]=ceiling; absoluteDay[a]=period;
        hardSingle[a]=ceiling; hardDay[a]=period;
`}        accepted[a]=true;
        _set(a,one,day,true);
    }
    function effective(address a) public view returns(uint256 one,uint256 day){
        if(!enabled[a])return(0,0);
        one=maximum[a];day=daily[a];
        Brake storage b=brake[a];
        if(block.timestamp<b.until){
            if(one>b.one)one=b.one;
            if(day>b.day)day=b.day;
        }
    }
    function restrict(address a,${c.amountType} one,${c.amountType} day,uint256 until,bytes32 reason) external nonReentrant {
        require(msg.sender==guardian && enabled[a] && reason!=0 && one<=day);
        (uint256 m,uint256 d)=effective(a);
        require(one<=m && day<=d && until>block.timestamp && until<=block.timestamp+3 days && until>=brake[a].until);
        brake[a]=Brake(one,day,until);
        emit Restricted(a,one,day,until,reason);
    }
    ${c.rolling?`// Include every overlapping hour. The oldest bucket is conservative by < 1 hour.
    function rollingSpent(address a) public view returns(uint256 total){
        uint256 h=block.timestamp/1 hours;
        for(uint256 j=0;j<=24 && j<=h;j++)total+=spent[a][h-j];
    }`:''}
    function _charge(address a,uint256 n) private {
        (uint256 one,uint256 day)=effective(a);
        require(n>0 && n<=one && _read(a)>=recognized[a]);
        recognized[a]-=n;
        ${c.rolling?'require(rollingSpent(a)+n<=day);spent[a][block.timestamp/1 hours]+=n;':'require((spent[a][block.timestamp/1 days]+=n)<=day);'}
    }
    mapping(address=>bool) public depositSource;
    event SourcePermission(address indexed source,bool enabled);
    event DepositCredit(address indexed source,address indexed token,bytes32 indexed ref,uint256 amount);
    // Only new, exact inflows from the caller. No data path to recognize donations.
    function creditDeposits(address a,uint256[] calldata amounts,bytes32[] calldata refs) external payable nonReentrant {
        require(!paused && depositSource[msg.sender] && enabled[a]);
        require(refs.length>0 && refs.length<=64 && refs.length==amounts.length);
        uint256 total;
        for(uint256 i=0;i<refs.length;++i){
            bytes32 ref=refs[i];
            require(ref!=0 && amounts[i]>0 && !recognizedReference[ref]);
            recognizedReference[ref]=true;
            total+=amounts[i];
            emit DepositCredit(msg.sender,a,ref,amounts[i]);
            emit Recognized(a,amounts[i],ref);
        }
        if(a==address(0))require(msg.value==total);
        else{
            require(msg.value==0);
            uint256 beforeVault=_read(a);
            uint256 beforeSender=IERC20(a).balanceOf(msg.sender);
            IERC20(a).safeTransferFrom(msg.sender,address(this),total);
            require(_read(a)==beforeVault+total && IERC20(a).balanceOf(msg.sender)+total==beforeSender);
        }
        require((recognized[a]+=total)<=_read(a));
    }
    function _policy(Proposal memory p) private {
        address a=p.target;Action k=p.action;
        ${c.arc?'':`if(k==Action.PairVault){
            require(a.code.length!=0 && ITreasuryTarget(a).owner()==address(this));
            require(pairedVault==address(0) || ITreasuryTarget(pairedVault).owner()!=address(this));
            _direct(a);
            pairedVault=a;
            _checkRoster();
            emit Paired(a);
            return;
        }`}
        if(k==Action.DepositSource){
            require(a!=address(0) && a!=address(this) && p.value<=1 && (!paused || p.value==0));
            depositSource[a]=p.value==1;
            emit SourcePermission(a,p.value==1);
        }else if(k==Action.Register){
${c.unlimited?`            require(p.data.length==64);
            (uint8 decimals,uint256 day)=abi.decode(p.data,(uint8,uint256));
            require(decimals<=36);
            _asset(a,p.value,day,decimals);
`:`            (uint8 decimals,uint256 day,uint256 ceiling,uint256 period)=abi.decode(p.data,(uint8,uint256,uint256,uint256));
            require(decimals<=36 && period<=${c.newCap} * uint256(10)**decimals);
            _asset(a,p.value,day,decimals,ceiling,period);
        }else if(k==Action.Ceilings){
            uint256 day=abi.decode(p.data,(uint256));
            require(p.value<=day && p.value<=absoluteSingle[a] && day<=absoluteDay[a]);
            hardSingle[a]=p.value;
            hardDay[a]=day;
            _set(a,maximum[a],daily[a],enabled[a]);
`}        }else if(k==Action.Configure){
            ${c.unlimited?'require(p.data.length==32);\n            ':''}_set(a,p.value,abi.decode(p.data,(uint256)),enabled[a]);
        }else if(k==Action.Activate){
            require(p.value<=1 && enabled[a]!=(p.value==1));
            // No debts accrue here. Unexecuted payments expire with this epoch.
            _read(a);
            _set(a,maximum[a],daily[a],p.value==1);
        }else if(k==Action.Recognize){
            require(accepted[a] && p.value>0 && (recognized[a]+=p.value)<=_read(a) && p.data.length==32 && bytes32(p.data)!=0);
            require(!recognizedReference[bytes32(p.data)]);
            recognizedReference[bytes32(p.data)]=true;
            emit Recognized(a,p.value,bytes32(p.data));
        }else if(k==Action.FundingRoute){
            require(p.value<=1 && !accepted[a] && a!=address(this));
            if(p.value==1){
                _direct(a);
                require(ITreasuryTarget(a).owner()==address(this));
                fundingVault[a]=a.codehash;
            }else delete fundingVault[a];
            emit Destination(a,fundingVault[a]);
        }else revert();
    }
    function _recover(Proposal memory p) private {
        address a=p.target;
        require(!accepted[a] && a!=address(this) && a.code.length>0 && p.value!=0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        require(ITokenDecimals(a).decimals()<=36);
        _transfer(a,p.replacement,p.value);
        emit Recovered(a,p.replacement,p.value);
    }
    function _fund(Proposal memory p) private {
        address a=p.target;address dest=p.replacement;
        require(fundingVault[dest]!=0 && dest.codehash==fundingVault[dest]);
        ITreasuryTarget vault=ITreasuryTarget(dest);
        require(vault.owner()==address(this));
        uint256 n=p.value;
        _charge(a,n);
        address token=a;
        uint256 credit=n;
        ${c.arc?'if(a==address(0)){require(n%1e12==0);token=ARC_USDC;credit=n/1e12;}':''}
        uint256 beforeVault=vault.accounted(token);
        uint256 beforeBalance=vault.getVaultBalance(token);
        uint256 beforeFrom=_read(a);
        uint256 nativeBefore=dest.balance;
        if(a==address(0))vault.fundCapital{value:n}(token,credit);
        else{
            IERC20 t=IERC20(a);
            require(t.allowance(address(this),dest)==0);
            t.forceApprove(dest,n);
            require(t.allowance(address(this),dest)==n);
            vault.fundCapital(token,n);
            t.forceApprove(dest,0);
            require(t.allowance(address(this),dest)==0);
        }
        require(_read(a)+n==beforeFrom && vault.getVaultBalance(token)==beforeBalance+credit);
        if(a==address(0))require(dest.balance==nativeBefore+n);
        require(vault.accounted(token)==beforeVault+credit && dest.codehash==fundingVault[dest]);
        emit Funding(dest,a,n,credit);
    }`;
}
