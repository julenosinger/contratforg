// Synthetic local networks only. No user RPC, private key or public broadcast.
import fs from 'node:fs';
import {runInNewContext} from 'node:vm';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {gov,config,source,oz} from '../treasury-config.mjs';
import {arc} from '../../contractforge-deploy/treasury-t1/generator.js';
import {migrate} from '../../contractforge-deploy/treasury-t1/migration.js';
import {alternatives,genesis} from '../../contractforge-deploy/treasury-t1/identities.js';
import {routes} from '../../contractforge-deploy/treasury-t1/routes.js';
const app=fs.readFileSync(new URL('../../contractforge-deploy/app.js',import.meta.url),'utf8');
const networks=runInNewContext(app.slice(app.indexOf('const NETWORKS'),app.indexOf('/* ---- Network capability'))+'\nNETWORKS');
const compiler=process.env.TREASURY_SOLC||'solc';
async function run(net){
 const chain=net.chainIdDec;
 // Optional read-only fork of one explicit public destination, with synthetic inputs only.
 let block=Number(process.env.FORK_BLOCK||0);
 const secondary=chain===137 && process.env.POLYGON_SECONDARY==='1';
 const endpoint=secondary?'https://polygon.drpc.org':alternatives[chain]||net.rpc;
 const fresh=process.env.FORK_HEAD==='1';
 if(fresh){
   assert(Number(process.env.CHECK_CHAIN)===chain&&!block);
   function read(method,params){
     const body=JSON.stringify({jsonrpc:'2.0',id:1,method,params});
     return JSON.parse(execFileSync('curl',['-fsS','--max-time','12','-H','Content-Type: application/json','--data',body,endpoint],{encoding:'utf8'})).result;
   }
   assert.equal(Number(read('eth_chainId',[])),chain);
   assert.equal(read('eth_getBlockByNumber',['0x0',false]).hash,genesis[chain]);
   block=Number(read('eth_blockNumber',[]));
   assert(block>0);
 }
 if(block)assert(Number(process.env.CHECK_CHAIN)===chain&&Number.isSafeInteger(block)&&block>0);
 const backend=block?['--fork-url',endpoint,'--fork-block-number',String(block)]:['--chain-id',String(chain)];
 const proc=spawn('anvil',['--host','127.0.0.1','--port','0',...backend],{stdio:['ignore','pipe','inherit']});
 try{
  let log='';
  while(!/Listening on 127\.0\.0\.1:\d+/.test(log))log+=String((await once(proc.stdout,'data'))[0]);
  const port=log.match(/Listening on 127\.0\.0\.1:(\d+)/)[1];
  async function rpc(method,...params){
    assert(proc.exitCode===null);
    const ans=await fetch('http://127.0.0.1:'+port,{method:'POST',headers:{'content-type':'application/json'},
      body:JSON.stringify({method,params,jsonrpc:'2.0',id:1})}).then(r=>r.json());
    if(ans.error)throw Error(method+' '+JSON.stringify(ans.error));
    return ans.result;
  }
  assert.match(await rpc('web3_clientVersion'),/anvil/i);
  assert.equal(Number(await rpc('eth_chainId')),chain);
  if(block)assert.equal(Number(await rpc('eth_blockNumber')),block);
  if(block&&!fresh&&alternatives[chain])assert.equal((await rpc('eth_getBlockByNumber','0x0',false)).hash,genesis[chain]);
  // This opt-in budget models a large block only on the local fork.
  // It does not show that any particular wallet or public RPC can use it.
  const large=process.env.MODEL_LARGE_BLOCK==='1';
  if(large){
    assert(block && [998,999].includes(chain));
    await rpc('evm_setBlockGasLimit',ethers.utils.hexValue(30000000));
    await rpc('evm_mine');
    assert.equal(Number((await rpc('eth_getBlockByNumber','latest',false)).gasLimit),30000000);
  }
  const budget=block&&[998,999].includes(chain)?Number((await rpc('eth_getBlockByNumber','latest',false)).gasLimit):30000000;
  if(process.env.EXPECT_LARGE_HEADER){
    assert(!large&&block&&[998,999].includes(chain));
    const header=await rpc('eth_getBlockByNumber',ethers.utils.hexValue(block),false);
    assert.equal(header.hash,process.env.EXPECT_LARGE_HEADER);
    assert.equal(budget,30000000);
  }
  const [from]=await rpc('eth_accounts');
  const b=config(chain);
  if(arc[chain]){
    b.domains=routes(chain).map(r=>r.domain);
    for(const a of b.assets)await rpc('anvil_setCode',a.token,'0x60'+ethers.utils.hexlify(a.decimals).slice(2)+'60005260206000f3');
    for(const a of arc[chain].slice(2,4))await rpc('anvil_setCode',a,'0x00');
  }else{
    b.cctp=false;
    b.assets=[{...config().assets[0],symbol:net.gasSymbol,token:'',native:true,decimals:18}];
    b.emitters='';
  }
  for(const capacity of ['fixed','unlimited']){
    let owner;
    for(const c of [{...gov,chain,capacity},{...b,capacity}]){
      const code=source(c);
      const migrated=await migrate(code,c.kind,chain,oz);
      assert.equal(source({...migrated.draft,confirmed:true}),code);
      const result=JSON.parse(execFileSync(compiler,['--optimize','--combined-json','bin,bin-runtime','-'],
        {input:code,encoding:'utf8',maxBuffer:3000000})).contracts;
      const sizes={};
      for(const [key,x] of Object.entries(result)){
        if(x.bin.length<500)continue;
        const name=key.split(':')[1];
        const runtime=x['bin-runtime'].length/2,init=x.bin.length/2+(name===b.name?32:0);
        assert(init<=49152 && runtime<=24576);
        sizes[name]={runtime,init};
      }
      const bytecode=result['<stdin>:'+c.name].bin;
      const data='0x'+bytecode+(owner?owner.slice(2).padStart(64,'0'):'');
      const tx=await rpc('eth_sendTransaction',{from,data,gas:ethers.utils.hexValue(budget)});
      let receipt;
      for(let n=0;n<100&&!receipt;n++){
        receipt=await rpc('eth_getTransactionReceipt',tx);
        if(!receipt)await new Promise(resolve=>setTimeout(resolve,50));
      }
      assert.equal(receipt.status,'0x1');
      const deployed=await rpc('eth_getCode',receipt.contractAddress,'latest');
      assert.equal(deployed.length/2-1,sizes[c.name].runtime);
      owner=receipt.contractAddress;
      console.log(JSON.stringify({chain,modeledGasLimit:large?30000000:undefined,forkBlock:block||undefined,capacity,kind:c.kind,sizes,gas:Number(receipt.gasUsed),source:ethers.utils.id(code)}));
    }
  }
 }finally{proc.kill();}
}
for(const n of Object.values(networks)){
 if(process.env.INVENTORY)console.log(JSON.stringify(n));
 else if(n.solidityDeploy && (!process.env.CHECK_CHAIN||+process.env.CHECK_CHAIN===n.chainIdDec))await run(n);
}
