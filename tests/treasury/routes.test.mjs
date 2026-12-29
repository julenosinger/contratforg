import assert from 'node:assert/strict';
import {ethers} from 'ethers';
import {config,source,addr} from '../treasury-config.mjs';
import {candidates,prepareOrigin} from '../../contractforge-deploy/treasury-t1/origins.js';
import {routes,destination,pairs} from '../../contractforge-deploy/treasury-t1/routes.js';
import {planChange,proposals} from '../../contractforge-deploy/treasury-t1/planning.js';
const u=ethers.utils;
const networks=new Set();
for(const chain of [5042,5042002]){
  const rows=routes(chain),other=chain===5042?5042002:5042,c=config(chain);
  const all=rows.map(r=>r.domain);
  assert(source({...c,assets:[{...c.assets[0],fulfill:false}]}).includes("registry.seed("));
  assert.deepEqual(all,[0,1,2,3,6,7,10,11,12,13,14,15,16,18,19,21,22,28,29,30,31,32,33,37]);
  for(const r of rows){
    assert(!networks.has(r.chain));networks.add(r.chain);
    assert.equal(r.qualified,false);
    assert.equal(r.decimals,6);
    assert.equal(r.destination,chain);
    for(const a of [r.token,r.messenger,r.transmitter])assert.equal(u.getAddress(a),a);
    const otherNet=routes(other).find(x=>x.domain===r.domain);
    assert.notEqual(r.messenger,otherNet.messenger);
    const single={...c,domains:[r.domain]};
    assert(source(single).includes('registry.seed('+(1n<<BigInt(r.domain))+',0,'));
    const fast={...single,fastDomains:[r.domain]};
    if(r.fast)assert.notEqual(source(single),source(fast));
    else assert.throws(()=>source(fast));
  }
  assert.throws(()=>source({...c,domains:[17]}));
  assert.throws(()=>source({...c,domains:[26]}));
  assert.throws(()=>source({...c,routeCap:'0'}));
  assert.throws(()=>source({...c,assets:[{...c.assets[0],structural:'99'}]}));
  assert(source({...c,assets:[{...c.assets[0],minimum:'0',target:'0',emergency:'0',structural:'10000000000000000000000'}]}));
  assert.equal(pairs(chain).length,chain===5042?7:8);
  for(const p of pairs(chain)){
    assert.equal(destination(chain).extra[p.symbol].id,p.tokenId);
    assert.equal(destination(chain).extra[p.symbol].decimals,p.decimals);
  }
  const weth=destination(chain).extra.WETH;
  const w={...c.assets[1],symbol:'WETH',token:weth.token,decimals:18,fulfill:true};
  assert(source({...c,assets:[c.assets[0],w],emitters:''}));
  assert.throws(()=>source({...c,assets:[c.assets[0],{...w,token:addr(11)}]}));
  for(const [i,p] of proposals(chain).entries()){
    const change=planChange(chain,i,'0',0,'0.01',p.fast);
    assert.equal(change.cap,String(10n**BigInt(p.decimals-2)));
    assert.equal(change.hash,u.keccak256(change.steps[1].data));
    assert.equal(change.steps[0].data.slice(10),change.hash.slice(2));
    assert.equal(planChange(chain,i,'1',2,'',false).steps.length,1);
    assert.throws(()=>planChange(chain,i,'0',1,'',false));
    assert.throws(()=>planChange(chain,i,'1',0,'0',false));
  }
  for(const r of candidates(chain)){
    const d=r.domain;
    if(d===8||d===9)assert.equal(r.protocol,"V2 · Standard");
    const payer=d===27?r.token.slice(5):d===5?r.token:'0x55';
    const emitter=d===27?'CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABSC4':payer;
    const event={intent:u.id('intent'),beneficiary:addr(1),success:true,emitter,payer,token:r.token,finality:r.finality,
      transaction:d===27?'01'.repeat(32):d===5?'1'.repeat(63)+'2':d===8?'1'.repeat(31)+'2':'0x32',
      position:d===27?'2.0':'2',amount:d===27?'100':'10'};
    const expected={...event,gross:'10'};
    const prep=x=>prepareOrigin(chain,d,{...event,...x},expected,u);
    const result=prep({});
    assert.equal(result.executable,false);
    assert.throws(()=>prep({success:false}));
    assert.throws(()=>prep({finality:'unconfirmed'}));
    assert.throws(()=>prep({token:candidates(other).find(x=>x.domain===d).token}));
    assert.throws(()=>prep({amount:'101'}));
    assert.throws(()=>prep({position:'02'}));
    assert.throws(()=>prep({transaction:'!'}));
    assert.throws(()=>source({...c,domains:[d]}));
  }
}
console.log('PASS 48 EVM configurations, 15 CCTPx pairs, 10 native planning formats and timed proposal encoding');
