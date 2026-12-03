export const fieldTypes=['text','email','tel','textarea','select','checkbox'];
const badKeys=new Set(['__proto__','constructor','prototype','website','requestId','formId','formVersion']);
export function fieldsFor(form){
 if(!Array.isArray(form?.fields)||form.fields.length>20)throw Error('Form configuration unavailable');
 const seen=new Set();const fields=form.fields.filter(f=>!f.hidden).map(f=>{
 if(!/^[a-z][a-zA-Z0-9_]{0,39}$/.test(f.name||'')||badKeys.has(f.name)||seen.has(f.name)||!fieldTypes.includes(f.type)||!f.label?.trim())throw Error('Form configuration unavailable');seen.add(f.name);
 const options=Array.isArray(f.options)?f.options.filter(x=>typeof x==='string'&&x.trim()&&x.length<=200):[];
 if(f.type==='select'&&(!options.length||options.length>30||new Set(options).size!==options.length))throw Error('Form configuration unavailable');
 const textField=['text','tel','textarea'].includes(f.type);
 const unlimited=textField&&f.lengthMode==='none';
 const maxLength=unlimited?null:f.type==='email'?254:textField?(f.maxLength??null):null;
 const minLength=unlimited||!textField?0:(f.minLength??0);
 if(!Number.isInteger(minLength)||minLength<0||minLength>15000||(maxLength!==null&&(!Number.isInteger(maxLength)||maxLength<1||maxLength>15000||minLength>maxLength)))throw Error('Form configuration unavailable');
 return {name:f.name,type:f.type,label:f.label.slice(0,120),placeholder:String(f.placeholder||'').slice(0,200),description:String(f.description||'').slice(0,400),required:f.required===true,minLength,maxLength,options,width:f.width==='half'?'half':'full'};
 });
 if(!fields.some(f=>f.name==='email'&&f.type==='email'&&f.required))throw Error('Form requires an enabled, required email field');
 return fields;
}
export function publicForm(form){return {id:form._id,version:form._rev,title:form.title,submitLabel:form.submitLabel||'Send enquiry',note:form.note||'Your details are saved securely to respond to your enquiry.',successTitle:form.successTitle||'Thank you for reaching out.',successMessage:form.successMessage||'Your enquiry has been received. We will reply to your email.',fields:fieldsFor(form)};}
export function validateAnswers(body,form){
 if(body.formId!==form._id||body.formVersion!==form._rev)throw Error('Please reload this page; the form has changed.');
 const source=body.answers;if(!source||typeof source!=='object'||Array.isArray(source))throw Error('Please complete the form.');
 const fields=fieldsFor(form),allowed=new Set(fields.map(f=>f.name));if(Object.keys(source).some(k=>!allowed.has(k)))throw Error('Please reload this page before submitting.');
 const answers=fields.map(f=>{let value=source[f.name];if(f.type==='checkbox'){if(value!==undefined&&typeof value!=='boolean')throw Error('Please check '+f.label);value=value===true;if(f.required&&!value)throw Error('Please check '+f.label);}else{if(value!==undefined&&typeof value!=='string')throw Error('Please check '+f.label);value=(value||'').trim();if((f.required&&!value)||(value&&(value.length<f.minLength||(f.maxLength!==null&&value.length>f.maxLength)||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(value))))throw Error('Please check '+f.label);if(value&&f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))throw Error('Enter a valid email address.');if(value&&f.type==='select'&&!f.options.includes(value))throw Error('Please choose a valid '+f.label);}
 return {_key:f.name,name:f.name,label:f.label,type:f.type,value:String(value)};});
 return {answers,name:answers.find(a=>a.name==='name')?.value||'Website visitor',email:answers.find(a=>a.name==='email').value,service:answers.find(a=>a.name==='service')?.value||form.title,message:answers.find(a=>a.name==='message')?.value||'',formId:form._id,formTitle:form.title,formVersion:form._rev};
}
