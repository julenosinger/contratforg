import {pins} from './pins.js';

export const limits = Object.freeze({count:128, individual:262144, project:2097152, archive:4194304});
const encoder = new TextEncoder();
const decode = bytes => new TextDecoder('utf-8',{fatal:true}).decode(bytes);
export function check(ok,message){ if (!ok) throw new Error(message); }
export const canonical = value => Array.isArray(value) ? '['+value.map(canonical).join(',')+']' :
  value && typeof value === 'object' ? '{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+canonical(value[k])).join(',')+'}' : JSON.stringify(value);
export async function sha(data){
  const buf=typeof data==='string'?encoder.encode(data):data;
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buf)),x=>x.toString(16).padStart(2,'0')).join('');
}
export function safePath(path){
  check(typeof path==='string' && path.length<=220 && /^[a-zA-Z0-9_@+./ -]+$/.test(path)
    && path.split('/').every(x=>x && x.trim()===x && !x.endsWith('.') && !['__proto__','prototype','constructor'].includes(x))
    && !path.startsWith('@') && !path.startsWith('node_modules/'), 'Unsafe or reserved path: '+String(path).slice(0,220));
  return path;
}
export const allowed = name=>/\.sol$|(^|\/)(foundry\.toml|remappings\.txt)$/.test(name);
export function validate(entries){
  const files=Object.create(null), lower=new Set();
  let size=0;
  for(const [name,content] of entries){
    safePath(name);
    check(allowed(name) && typeof content==='string' && !content.includes('\0'),'Only Solidity and Foundry configuration files are accepted');
    const length=encoder.encode(content).length;
    check(length<=limits.individual && (size+=length)<=limits.project && lower.size<limits.count, 'Project limits exceeded');
    check(!lower.has(name.toLowerCase()),'Duplicate path: '+name);
    lower.add(name.toLowerCase()); files[name]=content;
  }
  check(lower.size,'No supported project files');
  return files;
}
async function bounded(stream,limit){
  const chunks=[]; let size=0;
  for await (const part of stream){
    size+=part.length; check(size<=limit,'Decompressed file exceeds limit'); chunks.push(part);
  }
  const all=new Uint8Array(size); let offset=0;
  for(const c of chunks){ all.set(c,offset); offset+=c.length; }
  return all;
}
function crc(bytes){
  let c=-1;
  for(const b of bytes){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0);}
  return (~c)>>>0;
}
// Read only text to memory. Never extract paths, follow symlinks, or run imported build steps.
export async function unzip(bytes,githubOptions=null){
  check(bytes.byteLength<=limits.archive,'Archive too large');
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  const u16=i=>view.getUint16(i,true), u32=i=>view.getUint32(i,true);
  let end=bytes.length-22;
  while(end>=0 && end>=bytes.length-65557 && u32(end)!==0x06054b50)end--;
  check(end>=0 && u32(end)===0x06054b50 && end+22+u16(end+20)===bytes.length && !u32(end+4),'Invalid ZIP');
  let root='',revision='';
  if(githubOptions){
    revision=decode(bytes.slice(end+22));
    check(/^[a-f0-9]{40}$/.test(revision),'Missing archive commit');
    if(/^[0-9a-f]{40}$/i.test(githubOptions.ref))check(revision===githubOptions.ref.toLowerCase(),'GitHub commit mismatch');
  }
  let p=u32(end+16), total=0;
  const count=u16(end+10), entries=[], start=p;
  check(count<=512 && p+u32(end+12)===end,'Invalid ZIP directory or too many entries');
  for(let i=0;i<count;i++){
    check(u32(p)===0x02014b50 && !(u16(p+8)&1) && (u32(p+38)>>>28)!==10,'Invalid, encrypted or linked entry');
    const n=u16(p+28), path=decode(bytes.slice(p+46,p+46+n));
    safePath(path.replace(/\/$/,''));
    const offset=u32(p+42), method=u16(p+10), length=u32(p+24), packed=u32(p+20), checksum=u32(p+16);
    const pos=offset+30+u16(offset+26)+u16(offset+28);
    check(u32(offset)===0x04034b50 && u16(offset+8)===method && pos+packed<=start &&
      decode(bytes.slice(offset+30,offset+30+u16(offset+26)))===path,'ZIP header mismatch');
    p+=46+n+u16(p+30)+u16(p+32);
    let name=path;
    if(githubOptions){
      const [top,...rest]=path.split('/');
      if(!root)root=top;
      check(root===top && rest.length,'Invalid GitHub project root');
      name=rest.join('/');
      if(!name.startsWith(githubOptions.prefix))continue;
      name=name.slice(githubOptions.prefix.length);
    }
    if(!allowed(name))continue;
    check([0,8].includes(method) && length<=limits.individual && (total+=length)<=limits.project,'Unsupported compression or ZIP too large');
    const block=bytes.slice(pos,pos+packed);
    const out=method===0?block:await bounded(new Blob([block]).stream().pipeThrough(new DecompressionStream('deflate-raw')),length);
    check(length===out.length && crc(out)===checksum,'Corrupt ZIP entry');
    entries.push([name,decode(out)]);
  }
  check(p===end,'Invalid ZIP directory');
  const files=validate(entries);
  return githubOptions?{files,revision}:files;
}
export async function github(repo,ref,folder='',request=fetch){
  const match=/^(?:https:\/\/github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/.exec(repo.trim());
  check(match && !match.slice(1).some(x=>/^\.{1,2}$/.test(x)) && /^[\w./-]{1,180}$/.test(ref) && !ref.includes('..') && ref!=='.','Use owner/repo and a branch or commit');
  const prefix=folder?safePath(folder.replace(/\/$/,''))+'/':'';
  const repoId=match[1]+'/'+match[2];
  const zip=await request('/api/studio?archive='+encodeURIComponent(repoId)+'&ref='+encodeURIComponent(ref),
    {credentials:'omit',redirect:'error',signal:AbortSignal.timeout(25000)});
  if(zip.ok)return unzip(await bounded(zip.body,limits.archive),{ref,prefix});
  // A large repository may still have a small source folder. Ask for immutable blobs only.
  const base='/repos/'+repoId;
  async function get(path){
    const r=await request('/api/studio?github='+encodeURIComponent(base+path),{credentials:'omit',redirect:'error',signal:AbortSignal.timeout(15000)});
    check(r.ok,'GitHub HTTP '+r.status+' · check the public ref or use ZIP');
    return JSON.parse(decode(await bounded(r.body,limits.archive)));
  }
  const commit=await get('/commits/'+encodeURIComponent(ref));
  check(/^[a-f0-9]{40}$/.test(commit.sha) && /^[a-f0-9]{40}$/.test(commit.commit.tree.sha),'Invalid commit');
  if(/^[a-f0-9]{40}$/i.test(ref)) check(commit.sha===ref.toLowerCase(),'Unexpected Git commit');
  const tree=await get('/git/trees/'+commit.commit.tree.sha+'?recursive=1');
  check(!tree.truncated,'Truncated Git tree. Use ZIP.');
  const selected=tree.tree.filter(x=>x.type==='blob' && x.path.startsWith(prefix) && allowed(x.path));
  check(selected.length<=limits.count && selected.reduce((n,x)=>n+x.size,0)<=limits.project,'Repository exceeds limits');
  const entries=[];
  for(const f of selected){
    const name=safePath(f.path.slice(prefix.length));
    check(/^100(644|755)$/.test(f.mode) && f.size<=limits.individual && /^[a-f0-9]{40}$/.test(f.sha),'Invalid blob or symlink');
    const data=await get('/git/blobs/'+f.sha);
    check(data.sha===f.sha && data.encoding==='base64','Blob identity mismatch');
    const bytes=Uint8Array.from(atob(data.content),c=>c.charCodeAt(0));
    check(bytes.length===f.size,'Blob size mismatch'); entries.push([name,decode(bytes)]);
  }
  return {files:validate(entries),revision:commit.sha};
}
export async function verified(name,hash){
  const r=await fetch('/studio/'+name,{cache:'no-cache',redirect:'error'});
  check(r.ok,'Missing dependency '+name);
  const bytes=await bounded(r.body,limits.archive);
  check(await sha(bytes)===hash,'Source integrity failure: '+name);
  return JSON.parse(decode(bytes));
}
export const balanca=()=>verified('balanca.json',pins.balanca);
export const openzeppelin=()=>verified('openzeppelin-5.4.0.json',pins.openzeppelin);
export const defaults=()=>({optimizer:{enabled:true,runs:200},evmVersion:'paris',viaIR:true,metadata:{bytecodeHash:'ipfs'},remappings:[]});
export const outputs=['abi','evm.bytecode.object','evm.deployedBytecode.object','evm.deployedBytecode.immutableReferences','evm.gasEstimates','storageLayout','metadata','evm.methodIdentifiers'];
export function foundry(files){
  const raw=files['foundry.toml']||'';
  const profile=(raw.split(/^\[profile\.default\]\s*$/m)[1]??raw).split(/^\[/m)[0];
  const value=k=>profile.match(new RegExp('^\\s*'+k+'\\s*=\\s*["\\x27]?([a-z0-9.]+)','mi'))?.[1];
  const settings=defaults();
  settings.optimizer.enabled=value('optimizer')==='true';
  settings.optimizer.runs=Number(value('optimizer_runs')||200);
  settings.viaIR=value('via_ir')==='true';
  settings.evmVersion=value('evm_version')||'paris';
  settings.metadata.bytecodeHash=value('bytecode_hash')||'ipfs';
  settings.remappings=(files['remappings.txt']||profile.match(/remappings\s*=\s*\[([^\]]*)\]/)?.[1]||'')
    .split(/[\n,]/).map(x=>x.replace(/['"]/g,'').trim()).filter(Boolean);
  return {settings,version:value('solc_version')||value('solc')};
}
export function pragmas(files){
  return Object.entries(files).flatMap(([name,text])=>Array.from(text.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g,'')
    .matchAll(/\bpragma\s+solidity\s+([^;]+)/g),m=>name+' · '+m[1]));
}
export function standard(files,settings,oz){
  const input=validate(Object.entries(files));
  const sources=Object.create(null);
  const maps=settings.remappings||[];
  check(maps.length<=32 && Array.isArray(maps),'Invalid remappings');
  for(const rule of maps)check(/^[\w./@-]+=[\w./@-]+$/.test(rule) && !rule.includes('..') &&
    !rule.startsWith('@openzeppelin/') && !rule.startsWith('@=') && !rule.startsWith('@openzeppelin='),'Unsafe remapping: '+rule);
  check(Number.isInteger(settings.optimizer?.runs) && settings.optimizer.runs>=0 && settings.optimizer.runs<=10000000,'Invalid optimizer runs');
  for(const [path,content] of Object.entries(input))if(path.endsWith('.sol'))sources[path]={content};
  check(Object.keys(sources).length,'Add a Solidity file first');
  function visit(name){
    const text=sources[name].content.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\*[\s\S]*?\*\/|\/\/.*/g,
      token=>token.startsWith('/')?' ':token);
    for(const m of text.matchAll(/\bimport\s+(?:[^;]*?\s+from\s+)?["']([^"']+)["']/g)){
      let path=m[1];
      if(path.startsWith('.')){
        const parts=name.split('/').slice(0,-1);
        for(const part of path.split('/')){
          if(part==='..'){check(parts.length,'Import escapes project');parts.pop();}
          else if(part!=='.')parts.push(part);
        }
        path=parts.join('/');
      }
      const rule=maps.filter(r=>path.startsWith(r.split('=')[0])).sort((a,b)=>b.indexOf('=')-a.indexOf('='))[0];
      if(rule){const [from,to]=rule.split('=');path=to+path.slice(from.length);}
      if(Object.hasOwn(sources,path))continue;
      check(Object.hasOwn(oz,path),'Unresolved import in '+name+': '+path);
      sources[path]={content:oz[path]}; visit(path);
    }
  }
  for(const path of Object.keys(sources))visit(path);
  return {language:'Solidity',sources,settings:{...settings,outputSelection:{'*':{'*':outputs}}}};
}
export function fromStandard(input,oz){
  check(input.language==='Solidity' && input.sources,'Standard JSON Solidity input required');
  const files=[];
  for(const [name,src] of Object.entries(input.sources)){
    check(typeof src.content==='string' && !src.urls,'Inline sources only');
    if(name.startsWith('@openzeppelin/'))check(src.content===oz[name],'Modified dependency');
    else files.push([name,src.content]);
  }
  const settings={...defaults(),...input.settings};
  if(!input.settings?.viaIR) settings.viaIR=false;
  settings.optimizer={enabled:false,runs:200,...input.settings?.optimizer};
  check(input.settings?.evmVersion,'Specify evmVersion to ensure reproducibility');
  check(!settings.modelChecker && !settings.debug?.debugInfo?.includes('*'),'Unsupported compiler option');
  return {files:validate(files),settings};
}
export function compile(input,version){
  return new Promise((resolve,reject)=>{
    const worker=new Worker('/solc-worker.js');
    let compiler;
    const timer=setTimeout(()=>finish(Error('Compiler time limit exceeded')),120000);
    function finish(error,result){ clearTimeout(timer);worker.terminate();if(error)reject(error);else resolve(result); }
    worker.onerror=e=>finish(Error(e.message||'Compiler worker failed'));
    worker.onmessage=({data})=>{
      if(!data.ok)return finish(Error(data.error));
      if(data.id===1){compiler=data.compiler;worker.postMessage({id:2,type:'compile',input:JSON.stringify(input)});}
      else try {finish(null,{compiler,output:JSON.parse(data.output)});}catch(e){finish(e);}
    };
    worker.postMessage({id:1,type:'load',version});
  });
}
export function diagnostics(input,output){
  return (output.errors||[]).map(e=>{
    const {file,start}=e.sourceLocation||{};
    const source=input.sources[file]?.content;
    const line=source?decode(encoder.encode(source).slice(0,start)).split('\n').length:0;
    return (file?file+':'+line+' · ':'')+e.severity+' · '+e.message;
  });
}
export function artifacts(output){
  const list={};
  for(const [file,group] of Object.entries(output.contracts||{})){
    for(const [name,contract] of Object.entries(group)){
      const id=file+':'+name;
      list[id]={id,file,name,...contract,deployable:/^[a-f0-9]+$/i.test(contract.evm?.bytecode?.object||'')};
    }
  }
  return list;
}
