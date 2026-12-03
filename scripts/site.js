/* Progressive enhancement for Loon Studio's static homepage. */
(()=>{'use strict';
const $$=(s,e=document)=>Array.from(e.querySelectorAll(s));const reduced=matchMedia('(prefers-reduced-motion: reduce)');
// Webflow branding is disabled in the document metadata. Remove any stale badge.
$$('.w-webflow-badge').forEach(e=>e.remove());
const toast=document.querySelector('.studio-toast');let toastTimer;function notify(text){toast.textContent=text;toast.setAttribute('data-visible','');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.removeAttribute('data-visible'),3500)}
// Native dialogs: preserve semantic links, focus, Escape, backdrop dismissal and history.
const supportsDialog=typeof HTMLDialogElement!=='undefined';let opener=null,dialogHash=false;let previousOverflow='';let hashBeforeDialog='';
function openDialog(id,source,updateHash=true){const d=document.getElementById(id);if(!supportsDialog||!(d instanceof HTMLDialogElement))return false;const existing=document.querySelector('dialog[open]');if(existing===d)return true;if(existing)existing.close();opener=source||document.activeElement;hashBeforeDialog=location.hash;previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';document.documentElement.classList.add('studio-modal-open');document.dispatchEvent(new Event('studio:modalchange'));d.showModal();if(updateHash){history.pushState({studioDialog:id},'',`#${id}`);dialogHash=true}return true}
$$('[data-dialog]').forEach(a=>a.addEventListener('click',e=>{const id=a.dataset.dialog;if(openDialog(id,a)){e.preventDefault();const nav=document.querySelector('.w-nav-button.w--open');if(nav)nav.click()}}));
$$('.studio-dialog').forEach(d=>{d.querySelector('.studio-dialog-close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]')){document.documentElement.classList.remove('studio-modal-open');document.dispatchEvent(new Event('studio:modalchange'))}document.body.style.overflow=previousOverflow;if(dialogHash){history.replaceState(null,'',location.pathname+location.search+hashBeforeDialog);dialogHash=false}opener?.focus({preventScroll:true})});$$('a[href="#contact"]',d).forEach(a=>a.addEventListener('click',()=>{if(a.dataset.service){const field=document.querySelector('#project-form select[name=service]');field.value=a.dataset.service;field.dispatchEvent(new Event('change',{bubbles:true}))}d.close();setTimeout(()=>document.querySelector('#contact').scrollIntoView({behavior:reduced.matches?'instant':'smooth'}),0)}))});
addEventListener('popstate',()=>{const d=document.querySelector('dialog[open]');if(d){dialogHash=false;d.close()}const id=location.hash.slice(1);if(supportsDialog&&document.getElementById(id) instanceof HTMLDialogElement)openDialog(id,null,false)});
const initial=location.hash.slice(1);if(supportsDialog&&document.getElementById(initial) instanceof HTMLDialogElement)openDialog(initial,null,false);
// Close mobile navigation after local navigation; native anchor behavior remains intact.
$$('.w-nav a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const nav=document.querySelector('.w-nav-button.w--open');if(nav)nav.click();$$('.w-dropdown-toggle[aria-expanded="true"]').forEach(b=>b.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',keyCode:27,bubbles:true})))}));
// Capture dismissal before canvas/interaction handlers can stop propagation.
const menuDropdowns=$$('.navbar-6 .w-dropdown');
function closeMegaMenu(dropdown){if(window.jQuery)window.jQuery(dropdown).triggerHandler('w-close');else dropdown.querySelector('.w-dropdown-toggle')?.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',keyCode:27,bubbles:true}))}
function dismissOutsideMenus(event){for(const dropdown of menuDropdowns){const toggle=dropdown.querySelector('.w-dropdown-toggle'),panel=dropdown.querySelector('.w-dropdown-list');if(toggle?.getAttribute('aria-expanded')!=='true')continue;const path=event.composedPath();const content=panel?.querySelector('.navbar_dropdown-list-content-wrapper');if(path.includes(toggle)||path.includes(content||panel))continue;closeMegaMenu(dropdown)}}
for(const event of ['pointerdown','click','focusin'])document.addEventListener(event,dismissOutsideMenus,true);
// Pointer events inside canvas iframes do not bubble into the parent document.
window.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement?.tagName==='IFRAME')menuDropdowns.forEach(closeMegaMenu)},0));
// Contact requests are stored server-side before confirmation.
const form=document.querySelector('#project-form'),status=document.querySelector('#project-status');
let requestId=crypto.randomUUID(),sending=false,sent=false;
const submitButton=form.querySelector('button[type="submit"]'),submitLabel=submitButton.textContent;
function contactStatus(title,message){status.hidden=false;status.querySelector('h3').textContent=title;status.querySelector('[data-summary]').textContent=message;status.focus({preventScroll:true})}
form.addEventListener('submit',async e=>{e.preventDefault();if(sending||sent||!form.reportValidity())return;
 const data=Object.fromEntries(new FormData(form));
 for(const key of ['name','message']){const field=form.elements.namedItem(key);field.setCustomValidity(String(data[key]||'').trim()?'':'Please enter a value.');if(!field.reportValidity())return}
 sending=true;submitButton.disabled=true;submitButton.textContent='Sending…';form.setAttribute('aria-busy','true');
 try{const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,requestId}),signal:AbortSignal.timeout(45000)});const result=await response.json();if(!response.ok||!result.ok)throw Error(result.error||'Please try again shortly.');sent=true;submitButton.textContent='Enquiry received';contactStatus('Thank you for reaching out.',`Thanks, ${data.name.trim()}. Your enquiry has been received. We will reply to your email.`)}
 catch(error){contactStatus('Your enquiry was not confirmed.',error.name==='TimeoutError'?'The request timed out. Please retry; your enquiry will not be duplicated.':error.message);submitButton.disabled=false;submitButton.textContent=submitLabel}
 finally{sending=false;form.removeAttribute('aria-busy')}
});
$$('input,textarea,select',form).forEach(field=>field.addEventListener('input',()=>{field.setCustomValidity('');if(!sending){requestId=crypto.randomUUID();sent=false;submitButton.disabled=false;submitButton.textContent=submitLabel}status.hidden=true}));
submitButton.disabled=false;
// The user can browse without JavaScript; hide links to dialogs only when unsupported.
if(!supportsDialog)$$('[data-dialog]').forEach(a=>{a.href='#contact';a.removeAttribute('data-dialog')});

})();
