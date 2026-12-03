import {submit,formConfig} from '../server/contact.mjs';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method==='GET'){try{return res.status(200).json(await formConfig())}catch{return res.status(503).json({error:'Contact form is temporarily unavailable.'})}}
 if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return res.status(405).json({error:'Method not allowed'});}
 if(!['https://www.loonlab.co','https://loonlab.co'].includes(req.headers.origin))return res.status(403).json({error:'Invalid origin'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'JSON required'});
 try{
 let body=req.body;if(typeof body==='string'){if(Buffer.byteLength(body)>16000)return res.status(413).json({error:'Form is too large'});try{body=JSON.parse(body)}catch{return res.status(400).json({error:'Invalid form'})}}
 if(Buffer.byteLength(JSON.stringify(body||{}))>16000)return res.status(413).json({error:'Form is too large'});
 if(body?.website)return res.status(400).json({error:'Please check the form.'});
 const ip=String(req.headers['x-vercel-forwarded-for']||req.headers['x-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
 const result=await submit(body,ip);if(result.limited)return res.status(429).json({error:'Too many enquiries. Please try again in an hour.'});
 return res.status(200).json({ok:true});
 }catch(e){const validation=/Please|Enter/.test(e.message);if(!validation)console.error('Contact request failed');return res.status(validation?400:503).json({error:validation?e.message:'We could not save your enquiry. Please try again shortly.'});}
}
