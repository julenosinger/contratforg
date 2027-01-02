import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {addr} from '../treasury-config.mjs';
import {snapshot} from './continuity.mjs';
import {receiptJournal,directCredit,receiptIdentity} from './integrity49.mjs';
const u=ethers.utils,{id,hexZeroPad:pad}=u;
const tx=id('transaction'),blockHash=id('block'),token=addr(40),vault=addr(31),source=addr(27);
const log={address:token,topics:[id('Transfer(address,address,uint256)'),pad(source,32),pad(vault,32)],
  logIndex:23,data:pad('0x01',32),transactionHash:tx,blockHash};
const input={receipt:{transactionHash:tx,blockHash,blockNumber:15,status:1,logs:[log,{...log,logIndex:24}]},
  transaction:{hash:tx,chainId:10,from:source,to:token},chain:10,ordinal:0,
  classification:'direct-capital',alreadyAssigned:false,authorizedSender:true,reviewedAsset:true,
  finalized:{hash:blockHash,number:15,height:17},vault,asset:token,source,report:id('report'),expires:600,now:200,
  amount:1,epoch:3,evidence:addr(19)};
const first=directCredit(input);
assert.equal(first.key,u.keccak256(u.defaultAbiCoder.encode(['uint256','bytes'],[10,u.hexDataSlice(first.prefix,0,64)])));
assert.notEqual(first.key,receiptIdentity(5042,tx,23));
assert.notEqual(first.digest,directCredit({...input,epoch:4}).digest);
assert.equal(u.hexDataLength(first.prefix),160);
for(const patch of [{classification:'mint'},{alreadyAssigned:true},{authorizedSender:false},{reviewedAsset:false},
 {amount:2},{source:addr(3)},{source:ethers.constants.AddressZero},{asset:addr(12)},{vault:addr(19)},{chain:1},
 {now:600},{amount:2**54},{ordinal:2},{receipt:{...input.receipt,status:0}},
 {finalized:{...input.finalized,hash:id('changed')}},{finalized:{...input.finalized,height:12}},
 {receipt:{...input.receipt,logs:[{...log,removed:true}]}}])assert.throws(()=>directCredit({...input,...patch}));
const native={...input,asset:ethers.constants.AddressZero,transaction:{...input.transaction,value:1,to:vault,data:'0x'}};
assert.equal(directCredit(native).index,(1n<<256n)-1n);
assert.throws(()=>directCredit({...native,transaction:{...native.transaction,data:'0xff'}}));
const db=new DatabaseSync(':memory:');
const book=receiptJournal(db),leg=id('economic event / installment 1');
assert.equal(book.reserve({...first,leg}),first.key);
assert.throws(()=>book.finish(first.key,id('altered'),id('event')));
book.finish(first.key,first.digest,id('event'));
const successor=receiptJournal(db);
assert.throws(()=>successor.reserve({...first,leg:id('other'),nonce:id('nonce')}));
assert.throws(()=>successor.reserve({...first,index:27,leg:id('rerouted')}));
assert.throws(()=>successor.reserve({...first,tx:id('new'),leg}));
assert.throws(()=>successor.finish(first.key,first.digest,id('second')));
const second=directCredit({...input,ordinal:1});
const other=successor.reserve({...second,leg:id('installment 2'),nonce:id('nonce')});
assert.throws(()=>book.reserve({...second,tx:id('changed'),nonce:id('nonce'),leg:id('independent')}));
successor.contest(other,id('reorg'));
assert.throws(()=>book.finish(other,second.digest,id('receipt')));
assert.throws(()=>book.reserve({...second,leg:id('retry')}));
db.close();
console.log('PASS receipt identity, native and token validation, concurrent service and migration tombstones');
const manager=addr(8);
const provider={getNetwork:async()=>({chainId:1}),getBlock:async()=>({hash:blockHash}),
 getStorageAt:async()=>ethers.constants.HashZero,getCode:async()=>'0x6000',call:async()=>pad(manager,32)};
const service={address:addr(12),role:'service',kind:'direct',checks:[
 {method:'resolveTokenManager(bytes32)',args:[id('asset')],expected:pad(manager,32)}]};
const managed={address:manager,role:'manager',kind:'direct'};
await assert.rejects(snapshot(provider,1,15,[service]),/Unmonitored/);
const fp=(await snapshot(provider,1,15,[service,managed])).fingerprint;
const changed={...provider,getCode:async a=>a===manager?'0x6001':'0x6000'};
assert.notEqual(fp,(await snapshot(changed,1,15,[service,managed])).fingerprint);
await assert.rejects(snapshot({...provider,call:async()=>pad(addr(9),32)},1,15,[service,managed]),/Dependency changed/);
await assert.rejects(snapshot({...provider,call:async()=>pad('0x01',32)},1,15,[{...service,
  checks:[{method:'paused()',args:[],expected:pad('0x01',32)}]}]),/Issuer restriction/);
console.log('PASS resolved manager identity, dependency drift and freeze refusal');
