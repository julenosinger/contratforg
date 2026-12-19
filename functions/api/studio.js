// Same-origin public reads only. No user-provided upstream URL, authentication, account or signing method.
const networks={
  '998':['https://rpc.hyperliquid-testnet.xyz/evm','https://api.hyperliquid-testnet.xyz/info'],
  '999':['https://rpc.hyperliquid.xyz/evm','https://api.hyperliquid.xyz/info']
};
const methods=new Set(['eth_chainId','eth_blockNumber','eth_getCode','eth_getTransactionReceipt',
  'eth_getTransactionByHash','eth_getBlockByNumber','eth_getBalance','eth_getLogs','eth_call',
  'eth_getStorageAt','eth_getTransactionCount','eth_estimateGas','eth_usingBigBlocks','eth_bigBlockGasPrice','eth_gasPrice','net_version']);
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',
  'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"};
const fail=(status,error)=>new Response(JSON.stringify({error}),{status,headers});
function githubPath(path){
  const m=/^\/repos\/([A-Za-z0-9_-]{1,64})\/([A-Za-z0-9_.-]{1,100})\/(commits\/[A-Za-z0-9_.%/-]{1,540}|git\/trees\/[a-f0-9]{40}\?recursive=1|git\/blobs\/[a-f0-9]{40})$/.exec(path);
  if(!m || m[2]==='.' || path.includes('..') || /%(?!2F)/i.test(path) || path.includes('/./'))return null;
  return 'https://api.github.com'+path;
}
async function read(stream,limit,binary=false){
  if(!stream)throw Error('Empty input');
  const reader=stream.getReader(),parts=[];let total=0;
  try{
    while(true){
      const {value,done}=await reader.read();if(done)break;
      total+=value.byteLength;
      if(total>limit){await reader.cancel();throw Error('Size limit');}
      parts.push(value);
    }
    const blob=new Blob(parts);
    return binary?await blob.arrayBuffer():await blob.text();
  }finally{reader.releaseLock();}
}
export async function onRequest({request}){
  const url=new URL(request.url),q=url.searchParams;
  if(request.headers.get('Origin') && request.headers.get('Origin')!==url.origin)return fail(403,'Cross-origin request');
  if(request.headers.get('Sec-Fetch-Site')==='cross-site')return fail(403,'Cross-site request');
  // Workers support manual redirects. No headers or credentials are copied from the client.
  const opts={redirect:'manual',signal:AbortSignal.timeout(15000),
    headers:{Accept:'application/json','User-Agent':'ContractForge-ReadOnly'}};
  let target,archive=false;
  if(request.method==='GET' && q.has('archive')){
    const repo=q.get('archive'),ref=q.get('ref')||'';
    if(!/^[A-Za-z0-9_-]{1,64}\/[A-Za-z0-9_.-]{1,100}$/.test(repo) || repo.endsWith('/.') || repo.includes('..') ||
      !/^[\w.-][\w./-]{0,179}$/.test(ref)||ref.split('/').some(x=>!x||x==='.'||x.includes('..')))return fail(400,'Invalid repository or ref');
    target='https://codeload.github.com/'+repo+'/zip/'+ref;
    archive=true;opts.headers.Accept='application/zip';
  }else if(request.method==='GET'){
    target=githubPath(q.get('github')||'');if(!target)return fail(400,'Unsupported GitHub path');
  }else if(request.method==='POST'){
    const chain=q.get('chain');
    if(!Object.hasOwn(networks,chain) || !request.headers.get('Content-Type')?.startsWith('application/json'))return fail(400,'Unsupported network or type');
    opts.method='POST';opts.headers['Content-Type']='application/json';
    if(q.get('market')==='meta'){
      target=networks[chain][1];opts.body='{"type":"meta"}';
    }else{
      target=networks[chain][0];
      try{
        const {method,params,id,jsonrpc}=JSON.parse(await read(request.body,65536));
        if(!methods.has(method)||!Array.isArray(params)||!Number.isSafeInteger(id)||jsonrpc!=='2.0')return fail(400,'Read method required');
        if(method==='eth_getBlockByNumber'&&params[1]!==false)return fail(400,'Block headers only');
        opts.body=JSON.stringify({method,params,id,jsonrpc});
      }catch{return fail(400,'Malformed RPC request');}
    }
  }else return fail(405,'Unsupported method');
  let stage='fetch';
  try{
    const upstream=await fetch(target,opts);
    if(upstream.status>=300 && upstream.status<400)return fail(502,'Upstream redirect refused');
    if(!upstream.ok)return fail(upstream.status,'Public provider unavailable');
    stage='size';
    if(archive){
      const bytes=await read(upstream.body,4194304,true);
      if(new DataView(bytes).getUint32(0,true)!==0x04034b50)return fail(502,'Invalid GitHub archive');
      return new Response(bytes,{headers:{...headers,'Content-Type':'application/zip','Content-Disposition':'attachment; filename="project.zip"'}});
    }
    const body=await read(upstream.body,4194304);
    stage='json';
    JSON.parse(body);
    return new Response(body,{headers});
  }catch{return fail(502,'Public provider error · '+stage);}
}
