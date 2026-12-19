import assert from 'node:assert/strict';
import {onRequest} from '../functions/api/studio.js';
const original=globalThis.fetch;const outbound=[];
globalThis.fetch=async(url,options)=>{
  assert.equal(options.redirect,'manual');
  assert.equal(options.headers.authorization,undefined);
  assert.equal(options.headers.cookie,undefined);
  outbound.push([url,options.body]);return Response.json({ok:true});
};
const req=(path,body,origin='https://preview.test')=>onRequest({request:new Request('https://preview.test/api/studio?'+path,{
  method:body?'POST':'GET',headers:{origin,'content-type':'application/json',authorization:'TEST ONLY',cookie:'local=fixture'},body:body?JSON.stringify(body):undefined})});
try{
  const rpc={method:'eth_chainId',params:[],id:1,jsonrpc:'2.0'};
  for(const m of ['eth_sendRawTransaction','eth_sendTransaction','personal_sign','eth_sign','wallet_switchEthereumChain','eth_requestAccounts','debug_traceTransaction'])
    assert.equal((await req('chain=998',{...rpc,method:m})).status,400);
  for(const x of ['https://example.org','/repos/a/../commits/x','/repos/a/b/commits/%2e%2e%2fsecret','/repos/a/b/actions/runs'])
    assert.equal((await req('github='+encodeURIComponent(x))).status,400);
  assert.equal((await req('chain=999',rpc,'https://outside.test')).status,403);
  assert.equal((await req('chain=123',rpc)).status,400);
  assert.equal((await req('archive=owner%2Frepo&ref=..%2Fadmin')).status,400);
  assert.equal(outbound.length,0);
  for(const chain of ['998','999'])assert.equal((await req('chain='+chain,rpc)).status,200);
  await req('chain=999&market=meta',{type:'unexpected'});
  assert.equal(outbound[2][1],'{"type":"meta"}');
  assert.equal((await req('github='+encodeURIComponent('/repos/julenosinger/BalancaProtocol/commits/feature%2Ftest'))).status,200);
  assert.equal(outbound[3][0],'https://api.github.com/repos/julenosinger/BalancaProtocol/commits/feature%2Ftest');
  globalThis.fetch=async()=>new Response(null,{status:302,headers:{Location:'https://example.org'}});
  assert.equal((await req('chain=998',rpc)).status,502);
  console.log('PASS public read allowlist, credential stripping, trusted destinations and chain isolation');
}finally{globalThis.fetch=original;}
