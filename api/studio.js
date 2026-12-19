import {onRequest} from '../functions/api/studio.js';
export default async function handler(req,res){
  const url=new URL(req.url,'https://'+req.headers.host);
  const response=await onRequest({request:new Request(url,{method:req.method,headers:req.headers,
    body:req.method==='POST'?(typeof req.body==='string'?req.body:JSON.stringify(req.body)):undefined})});
  response.headers.forEach((value,name)=>res.setHeader(name,value));
  res.status(response.status).send(await response.text());
}
