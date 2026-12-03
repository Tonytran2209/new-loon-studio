import {publicForm,validateAnswers} from './form-model.mjs';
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
 const answers=doc.answers||[{label:'Name',value:doc.name},{label:'Email',value:doc.email},{label:'Service',value:doc.service},{label:'Message',value:doc.message}];
 const text=[intro,'',`Form: ${doc.formTitle||'Project enquiry'}`,...answers.map(a=>`${a.label}: ${a.value}`),'',`Received: ${doc.receivedAt}`,`Reference: ${doc._id}`].join('\n');
 return {from:'Loon Studio <website@loonlab.co>',to:[settings.recipient],reply_to:doc.email,subject,text,html:`<div style="font-family:Arial,sans-serif;color:#171717;max-width:600px;margin:auto;padding:32px"><h2 style="color:#146ef5">Loon Studio</h2><p>${escape(intro)}</p><p><b>Form:</b> ${escape(doc.formTitle||'Project enquiry')}</p><hr style="border:0;border-top:1px solid #e5e7eb">${answers.map(a=>`<p style="white-space:pre-wrap"><b>${escape(a.label)}:</b> ${escape(a.value)}</p>`).join('')}<p style="font-size:12px;color:#666">${escape(doc.receivedAt)} · ${escape(doc._id)}</p></div>`};
}
export async function notify(c,doc,settings){
 try{
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':doc._id},body:JSON.stringify(emailFor(doc,settings)),signal:AbortSignal.timeout(12000)});
 const data=await r.json();if(!r.ok||!data.id)throw Error('Email provider rejected notification');
 await c.patch(doc._id).set({notificationStatus:'sent',notificationId:data.id,notifiedAt:new Date().toISOString()}).commit();return true;
 }catch{await c.patch(doc._id).set({notificationStatus:'failed'}).commit();return false;}
}
export async function activeForm(c){
 const id=await c.fetch('*[_id == "homePage"][0].contact.form._ref');
 if(!id)return null;
 if(id.startsWith('drafts.')||id.startsWith('versions.'))throw Error('Form configuration unavailable');
 const form=await c.getDocument(id);if(!form||form._type!=='contactForm'||!form.enabled)throw Error('Contact form is temporarily unavailable');return form;
}
export async function formConfig(){const c=client(),form=await activeForm(c);if(!form)throw Error('Contact form is temporarily unavailable');return publicForm(form);}
function settingsFor(settings,formId){const route=settings?.forms?.find(x=>x.form?._ref===formId);return {...settings,...Object.fromEntries(Object.entries(route||{}).filter(([k,v])=>['recipient','subject','introduction'].includes(k)&&typeof v==='string'&&v.trim()))};}
export async function submit(b,ip){
 if(!process.env.SANITY_API_WRITE_TOKEN||!process.env.RESEND_API_KEY)throw Error('Contact service is not configured');
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(b?.requestId||''))throw Error('Please reload the page and try again.');
 const c=client(),form=await activeForm(c);
 const payload=form?validateAnswers(b,form):(()=>{const v=validate(b);return {name:v.name,email:v.email,service:v.service,message:v.message};})();
 const id=`contacts.${b.requestId}`,digest=createHash('sha256').update(JSON.stringify(payload)).digest('hex');
 const existing=await c.getDocument(id);
 const settings=settingsFor(await c.getDocument('contact.settings'),form?._id);
 if(existing){if(existing.payloadHash!==digest)throw Error('Please reload the page before sending a new enquiry.');if(existing.notificationStatus!=='sent'&&Date.now()-Date.parse(existing.receivedAt)<23*3600000&&settings?.enabled)await notify(c,existing,settings);return {ok:true};}
 if(!settings?.enabled||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.recipient||''))throw Error('Contact service is temporarily unavailable');
 const rateKey=createHmac('sha256',process.env.SANITY_API_WRITE_TOKEN).update(ip).digest('hex');
 const count=await c.fetch('count(*[_type == "contactSubmission" && rateKey == $key && receivedAt > $since])',{key:rateKey,since:new Date(Date.now()-3600000).toISOString()});if(count>=5)return {ok:false,limited:true};
 const doc=await c.createIfNotExists({_id:id,_type:'contactSubmission',...payload,payloadHash:digest,rateKey,receivedAt:new Date().toISOString(),status:'new',notificationStatus:'pending'});
 await notify(c,doc,settings);return {ok:true};
}
