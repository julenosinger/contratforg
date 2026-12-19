// Statically bind soljson's JS loader to the worker. The variable part is one compressed WASM payload.
// No second script fetch, generated code evaluation, extra origin or relaxed browser policy.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=new URL('../contractforge-deploy/',import.meta.url);
const src=new URL('solc-worker.js',root);
const worker=readFileSync(src,'utf8').split('// GENERATED SOLJSON LOADERS')[0];
const manifest=JSON.parse(readFileSync(new URL('vendor/MANIFEST.json',root)));
let loaders='';
for(const key of ['solc','solc30']){
 const m=manifest[key],data=readFileSync(new URL('vendor/'+m.file,root));
 assert.equal(createHash('sha256').update(data).digest('hex'),m.sha256);
 assert(worker.includes(m.sha256));
 const text=data.toString();
 const match=text.match(/"[a-zA-Z0-9+/]{500}/);
 assert(match);
 const body=text.slice(0,match.index)+'verifiedPayload'+text.slice(text.indexOf('"',match.index+1)+1);
 loaders+='loaders["'+m.version+'"] = function(verifiedPayload){'+body+'return Module;};\n';
}
writeFileSync(src,worker+'// GENERATED SOLJSON LOADERS\n'+loaders);
