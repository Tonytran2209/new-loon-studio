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
$$('.studio-dialog').forEach(d=>{d.querySelector('.studio-dialog-close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]')){document.documentElement.classList.remove('studio-modal-open');document.dispatchEvent(new Event('studio:modalchange'))}document.body.style.overflow=previousOverflow;if(dialogHash){history.replaceState(null,'',location.pathname+location.search+hashBeforeDialog);dialogHash=false}opener?.focus({preventScroll:true})});$$('a[href="#contact"]',d).forEach(a=>a.addEventListener('click',()=>{if(a.dataset.service){const field=document.querySelector('#project-form select[name=service]');if(field){field.value=a.dataset.service;field.dispatchEvent(new Event('change',{bubbles:true}))}}d.close();setTimeout(()=>document.querySelector('#contact').scrollIntoView({behavior:reduced.matches?'instant':'smooth'}),0)}))});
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
// The user can browse without JavaScript; hide links to dialogs only when unsupported.
if(!supportsDialog)$$('[data-dialog]').forEach(a=>{a.href='#contact';a.removeAttribute('data-dialog')});

})();
