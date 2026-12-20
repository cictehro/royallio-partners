import {handleContact} from '../server/contact.js';
export default async function handler(req,res){
if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({ok:false})}
const ip=String(req.headers['x-forwarded-for']||'').split(',')[0].trim()||req.socket?.remoteAddress||'unknown';
const r=await handleContact({body:req.body,ip,origin:req.headers.origin,host:req.headers.host,env:process.env});
res.status(r.status).json(r.json);
}
