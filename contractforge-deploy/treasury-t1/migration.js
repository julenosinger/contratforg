import {generate} from './generator.js';
import {recoverFields} from './legacy.js';
import {backup} from './backup.js';

export const seal=report=>ethers.utils.id(JSON.stringify(report));
const normalize=text=>text.replace(/\r\n?/g,'\n').trim().replace(/^```(?:solidity|sol)?\s*\n/i,'').replace(/\n```$/,'').trim();
function requireValid(ok){
  if(!ok)throw Error('Review source hash mismatch or incompatible configuration. Draft unchanged.');
}
function parse(s){
  return JSON.parse(s,(k,v)=>{
    requireValid(k!=='__proto__' && (typeof v!=='number'||Number.isSafeInteger(v)));
    return v;
  });
}
async function reproduce(version,config,oz){
  const build=version==='4.9'?generate:(await import('./archived.js')).archived[version];
  return build({...config,confirmed:true},oz).code;
}
export async function migrate(text,kind,chain,oz){
  requireValid(text.length<=1000000);
  let config,version,original;
  if(text.trimStart().startsWith('{')){
    const {seal:checksum,...report}=parse(text);
    const {source,configuration:c,schemaVersion}=report;
    requireValid(c&&c.kind===kind&&c.chain===chain&&(!report.target||report.target===c.name)&&
      (!report.chain||report.chain===chain)&&(!report.template||report.template==='treasury-'+kind));
    original=source;
    if(schemaVersion==='4.4'||schemaVersion==='4.5'||schemaVersion==='4.6'||schemaVersion==='4.7'||schemaVersion==='4.8'||schemaVersion==='4.9'){
      requireValid(checksum===seal(report));
      version=schemaVersion;
      requireValid(ethers.utils.id(await reproduce(version,c,oz))===source);
    }else{
      requireValid(!schemaVersion&&!checksum);
      const {archived}=await import('./archived.js');
      for(const [v,build] of Object.entries(archived)){
        try{
          if(Number(v)>=4.4)continue; // Sealed exports only
          if(ethers.utils.id(build({...c,confirmed:true},oz).code)===source){version=v;break;}
        }catch{/* Different schemas can legitimately reject these fields. */}
      }
      requireValid(version);
      if(version==='4'||version==='4.1')requireValid(!c.capacity||c.capacity==='fixed');
    }
    config={...c};
    // The earliest schema had UTC Vault periods and only an operational fee cap.
    if(version==='4'&&kind==='vault'){config.rolling=false;config.absoluteFee=c.cap;}
    if(version==='4'||version==='4.1')for(const a of config.assets||[])delete a.withdrawal;
  }else{
    const code=normalize(text);
    original=ethers.utils.id(code+'\n');
    version=code.match(/^\/\/ ContractForge T(4(?:\.[1-9])?) \|/m)?.[1];
    if(Number(version)>=4.4){
      const encoded=code.match(/^\/\/ CF-Treasury-4\.[456789] ([A-Za-z0-9+/=]+)$/m)?.[1];
      requireValid(encoded);
      config=parse(ethers.utils.toUtf8String(ethers.utils.base64.decode(encoded)));
      requireValid(normalize(await reproduce(version,config,oz))===code);
    }else{
      try{
        requireValid(version);
        const {archived}=await import('./archived.js');
        config=recoverFields(code,kind);
        const old=archived[version]({...config,confirmed:true},oz);
        requireValid(normalize(old.code)===code);
      }catch{
        throw Error('Cannot reproduce this source. Use an unmodified compatible export or its matching review.');
      }
    }
  }
  requireValid(config.kind===kind&&config.chain===chain);
  const draft=backup(config);
  if(config.planning!==undefined){
    requireValid(Array.isArray(config.planning)&&config.planning.every(n=>[5,8,9,25,27].includes(n)));
    draft.planning=[...new Set(config.planning)];
  }
  const next=generate({...draft,confirmed:true},oz);
  const hash=ethers.utils.id(next.code);
  if(version==='4.9'&&text.trimStart().startsWith('{'))requireValid(original===hash);
  return {version,original,hash,draft};
}
