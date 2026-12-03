import {createClient} from '@sanity/client';
import {createHash, createHmac} from 'node:crypto';
export const services=['Brand design','Web design & development','Motion & animation','Creative collaboration','Not sure yet'];
export const client=()=>createClient({projectId:'eeqvvhno',dataset:'production',apiVersion:'2025-02-19',useCdn:false,token:process.env.SANITY_API_WRITE_TOKEN,perspective:'raw'});
export const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function validate(b){
 if(!b||typeof b!=='object')throw Error('Please complete the form.');
 const out={};for(const [key,max] of [['name',100],['email',254],['service',80],['message',3000]]){if(typeof b[key]!=='string')throw Error('Please complete all required fields.');out[key]=b[key].trim();if(!out[key]||out[key].length>max||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(out[key]))throw Error('Please check your form details.');}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.email)||!services.includes(out.service)||out.message.length<20)throw Error('Enter a valid email and a project message of at least 20 characters.');
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(b.requestId||''))throw Error('Please reload the page and try again.');
 return {...out,requestId:b.requestId};
}
export function emailFor(doc,settings){
 const vars={name:doc.name,service:doc.service};const expand=s=>String(s).replace(/\{\{(name|service)\}\}/g,(_,k)=>vars[k]);
 const subject=expand(settings.subject||'New enquiry — {{service}}').replace(/[\r\n]/g,' ').slice(0,200);
 const intro=expand(settings.introduction||'A new project enquiry has arrived from {{name}}.');
 const text=[intro,'',`Name: ${doc.name}`,`Email: ${doc.email}`,`Service: ${doc.service}`,'',doc.message,'',`Received: ${doc.receivedAt}`,`Reference: ${doc._id}`].join('\n');
 return {from:'Loon Studio <website@loonlab.co>',to:[settings.recipient],reply_to:doc.email,subject,text,html:`<div style="font-family:Arial,sans-serif;color:#171717;max-width:600px;margin:auto;padding:32px"><h2 style="color:#146ef5">Loon Studio</h2><p>${escape(intro)}</p><hr style="border:0;border-top:1px solid #e5e7eb"><p><b>Name:</b> ${escape(doc.name)}<br><b>Email:</b> ${escape(doc.email)}<br><b>Service:</b> ${escape(doc.service)}</p><p style="white-space:pre-wrap">${escape(doc.message)}</p><p style="font-size:12px;color:#666">${escape(doc.receivedAt)} · ${escape(doc._id)}</p></div>`};
}
export async function notify(c,doc,settings){
 try{
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':doc._id},body:JSON.stringify(emailFor(doc,settings)),signal:AbortSignal.timeout(12000)});
 const data=await r.json();if(!r.ok||!data.id)throw Error('Email provider rejected notification');
 await c.patch(doc._id).set({notificationStatus:'sent',notificationId:data.id,notifiedAt:new Date().toISOString()}).commit();return true;
 }catch{await c.patch(doc._id).set({notificationStatus:'failed'}).commit();return false;}
}
export async function submit(b,ip){
 if(!process.env.SANITY_API_WRITE_TOKEN||!process.env.RESEND_API_KEY)throw Error('Contact service is not configured');
 const v=validate(b),c=client(),id=`contacts.${v.requestId}`;
 const payload={name:v.name,email:v.email,service:v.service,message:v.message};
 const digest=createHash('sha256').update(JSON.stringify(payload)).digest('hex');
 const existing=await c.getDocument(id);
 if(existing){if(existing.payloadHash!==digest)throw Error('Please reload the page before sending a new enquiry.');if(existing.notificationStatus!=='sent' && Date.now()-Date.parse(existing.receivedAt)<23*3600000){const settings=await c.getDocument('contact.settings');if(settings?.enabled)await notify(c,existing,settings);}return {ok:true};}
 const settings=await c.getDocument('contact.settings');
 if(!settings?.enabled||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.recipient||''))throw Error('Contact service is temporarily unavailable');
 const rateKey=createHmac('sha256',process.env.SANITY_API_WRITE_TOKEN).update(ip).digest('hex');
 const count=await c.fetch('count(*[_type == "contactSubmission" && rateKey == $key && receivedAt > $since])',{key:rateKey,since:new Date(Date.now()-3600000).toISOString()});
 if(count>=5)return {ok:false,limited:true};
 const doc=await c.createIfNotExists({_id:id,_type:'contactSubmission',...payload,payloadHash:digest,rateKey,receivedAt:new Date().toISOString(),status:'new',notificationStatus:'pending'});
 await notify(c,doc,settings);return {ok:true};
}
