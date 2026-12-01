import {imageUrl,applySEO} from './cms.mjs'
// Apply content to the existing editorial template so CMS edits preserve the UI guide and motion.
export function applyAboutContent(doc,content){
  if(!content)return
  const set=(selector,value)=>{if(typeof value==='string'){const el=doc.querySelector(selector);if(el)el.replaceChildren(...value.split('\n').flatMap((line,i)=>i?[doc.createElement('br'),doc.createTextNode(line)]:[doc.createTextNode(line)]))}}
  const sections=[['intro','.studio-about-intro'],['perspective','.studio-about-vision-copy'],['team','.studio-about-team .studio-section-header'],['principlesIntro','.studio-about-principles-header'],['clientsIntro','.studio-about-clients .studio-section-header']]
  for(const [key,selector] of sections){const value=content[key];if(!value)continue;set(selector+' .studio-eyebrow',value.eyebrow);set(selector+' h1, '+selector+' h2',value.heading);set(selector+' p',value.description)}
  set('#story-title',content.story?.heading);set('.studio-about-context',content.story?.description)
  for(const [key,selector] of [['primaryCta','.studio-about-actions .loonlab-primary-cta'],['secondaryCta','.studio-about-actions .loonlab-secondary-button']]){const cta=content[key],el=doc.querySelector(selector);if(!cta||!el)continue;if(cta.href&&/^(?:\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(cta.href))el.setAttribute('href',cta.href);const label=el.querySelector('.loonlab-button-link')||el;if(cta.label)label.textContent=cta.label}
  const image=(el,value,width)=>{if(!el||!value)return;const src=imageUrl(value,width);if(src){el.src=src;el.alt=value.alt||'';if(value.hotspot)el.style.objectPosition=`${value.hotspot.x*100}% ${value.hotspot.y*100}%`}}
  if(content.leadership?.length===2)doc.querySelectorAll('.studio-about-person').forEach((el,i)=>{const person=content.leadership[i];el.querySelector('h3').textContent=person.name;el.querySelector('p').textContent=person.role;image(el.querySelector('img'),person.portrait,960)})
  if(content.principles?.length===3)doc.querySelectorAll('.studio-about-principle').forEach((el,i)=>{el.querySelector('h3').textContent=content.principles[i].title;el.querySelector('p').textContent=content.principles[i].description||''})
  if(Array.isArray(content.clients)){const list=doc.querySelector('.studio-about-logo-grid'),prototype=list.firstElementChild.cloneNode(true);list.replaceChildren();for(const client of content.clients){const item=prototype.cloneNode(true);item.dataset.client=client.name;image(item.querySelector('img'),client.logo,480);list.append(item)}}
  if(content.seo)applySEO(doc,content.seo)
}
