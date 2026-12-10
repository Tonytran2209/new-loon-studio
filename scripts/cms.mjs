import {JSDOM} from 'jsdom'
export const escape = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export function safeUrl(value, fallback='#contact') {if(typeof value!=='string'||/[\u0000-\u0020\\]/.test(value))return fallback;return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(value)?value:fallback}
export function richText(blocks=[],projectImages=false) {let out='',list=null;const close=()=>{if(list){out+=`</${list}>`;list=null}};for(const b of blocks){if(b._type==='image'){close();out+=projectImages?projectImageMarkup(b):imageMarkup(b);continue}if(b._type!=='block')continue;let text=(b.children||[]).map(span=>{let t=escape(span.text).replace(/\n/g,'<br>');for(const mark of span.marks||[]){if(mark==='strong')t=`<strong>${t}</strong>`;else if(mark==='em')t=`<em>${t}</em>`;else{const a=b.markDefs?.find(d=>d._key===mark&&d._type==='link');if(a)t=`<a href="${escape(safeUrl(a.href))}">${t}</a>`}}return t}).join('');const next=b.listItem==='bullet'?'ul':b.listItem==='number'?'ol':null;if(next!==list){close();if(next){list=next;out+=`<${list}>`}}if(next)out+=`<li>${text}</li>`;else{const tag=['h2','h3','blockquote'].includes(b.style)?b.style:'p';out+=`<${tag}>${text}</${tag}>`}}close();return out}
export function imageUrl(image,width=1200){const url=image?.asset?.url;if(!url)return image?.localImage||'';const u=new URL(url);if(u.hostname!=='cdn.sanity.io')throw Error('Unexpected image host');u.searchParams.set('w',String(width));u.searchParams.set('fit','max');u.searchParams.set('auto','format');if(image.crop){const m=image.asset.metadata?.dimensions;if(m){const c=image.crop;u.searchParams.set('rect',[Math.round(c.left*m.width),Math.round(c.top*m.height),Math.max(1,Math.round((1-c.left-c.right)*m.width)),Math.max(1,Math.round((1-c.top-c.bottom)*m.height))].join(','))}}return u.href}
function imageMarkup(image){const src=imageUrl(image);return src?`<figure><img src="${escape(src)}" alt="${escape(image.alt)}" loading="lazy">${image.caption?`<figcaption>${escape(image.caption)}</figcaption>`:''}</figure>`:''}
function projectImageMarkup(image){
  const src=imageUrl(image)
  if(!src)return ''
  const {width,height}=image.asset?.metadata?.dimensions||{}
  const dimensions=width&&height?` width="${width}" height="${height}"`:''
  const long=height>width*2
  const widths=[480,800,1200].filter(size=>!width||size<=width)
  const sources=widths.map(size=>`${escape(imageUrl(image,size))} ${size}w`).join(', ')
  const responsive=sources?` srcset="${sources}" sizes="(max-width: 767px) calc(100vw - 48px), 720px"`:''
  const caption=image.caption?`<figcaption>${escape(image.caption)}</figcaption>`:''
  return `<figure class="studio-project-visual${long?' studio-project-visual-long':''}">
    <div class="studio-project-visual-frame"><img src="${escape(src)}"${responsive}${dimensions} alt="${escape(image.alt)}" loading="lazy" decoding="async"></div>
    ${long?`<p class="studio-project-visual-action"><a class="studio-button secondary" href="${escape(imageUrl(image,width))}">View full image</a></p>`:''}
    ${caption}
  </figure>`
}
const closeSvg='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>'
const dialogId=d=>d.sourceKey||`${d._type}-${d._id}`
function ctaHTML(cta,fallback='Start a project'){return `<a class="studio-button" href="${escape(safeUrl(cta?.href))}"${cta?.dialogId?` data-dialog="${escape(cta.dialogId)}"`:''}${cta?.serviceValue?` data-service="${escape(cta.serviceValue)}"`:''}>${escape(cta?.label||fallback)}</a>`}
function dialogHTML(d){const id=dialogId(d),service=d._type==='service';let content=richText(d.body);if(service)content+=`<div class="studio-service-detail-grid"><section><h3>Typical deliverables</h3><ul>${(d.deliverables||[]).map(s=>`<li>${escape(s)}</li>`).join('')}</ul></section><section><h3>A good starting point</h3><p>${escape(d.startingPoint)}</p></section></div>`;if(d._type==='exploration')content=imageMarkup(d.coverImage)+content;if(d._type==='post')content=`<span class="studio-tag">${escape(d.category)} · Studio note</span>`+content+`<p><a class="studio-inline-link" href="/insights/${escape(d.slug.current)}">Read full article</a></p>`;return `<dialog id="${escape(id)}" class="studio-dialog${service?' studio-service-dialog':''}" aria-labelledby="${escape(id)}-title"><div class="studio-dialog-header">${service?'<span class="studio-eyebrow">How we can help</span>':''}<h2 id="${escape(id)}-title">${escape(d.title)}</h2>${d._type==='exploration'?'<span class="studio-tag">Independent studio exploration</span>':''}<button class="studio-button secondary studio-button-icon studio-dialog-close" type="button" aria-label="Close dialog">${closeSvg}</button></div><div class="studio-dialog-body">${content}<div class="studio-dialog-end">${ctaHTML(d.cta)}</div></div></dialog>`}
function setImage(el,image){if(!el||!image)return;const src=imageUrl(image);if(!src)throw Error('Missing card image');el.src=src;el.alt=image.alt||'';el.removeAttribute('srcset');el.removeAttribute('sizes');el.loading='lazy';el.decoding='async';const dim=image.asset?.metadata?.dimensions;if(dim){el.width=dim.width;el.height=dim.height}if(image.hotspot)el.style.objectPosition=`${image.hotspot.x*100}% ${image.hotspot.y*100}%`}
function setLink(el,value){if(!el||!value)return;const label=el.querySelector('.loonlab-button-link');if(label)label.textContent=value.label;else {const textNode=[...el.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(textNode)textNode.textContent=value.label;else el.textContent=value.label}el.href=safeUrl(value.href);el.removeAttribute('aria-label');if(value.dialogId)el.dataset.dialog=value.dialogId;else delete el.dataset.dialog}
function text(el,value){if(!el||value===undefined)return;el.replaceChildren();String(value).split('\n').forEach((line,i)=>{if(i)el.append(el.ownerDocument.createElement('br'));el.append(el.ownerDocument.createTextNode(line))})}
export function renderHomepage(template,documents,{webServicePath}={}){const dom=new JSDOM(template),doc=dom.window.document,q=(s,e=doc)=>e.querySelector(s),all=(s,e=doc)=>[...e.querySelectorAll(s)],home=documents.find(d=>d._type==='homePage'),settings=documents.find(d=>d._type==='siteSettings');if(!home?.hero?.headline||!settings?.siteName)throw Error('Published homepage/settings are required');
const byType=type=>documents.filter(d=>d._type===type).sort((a,b)=>(a.order??999)-(b.order??999));
text(q('#top-heading .studio-sand-text'),home.hero.headline);text(q('#top .loonbal-body-text'),home.hero.description);setLink(q('#top .loonlab-primary-cta'),home.hero.primaryCta);setLink(q('#top .loonlab-secondary-button'),home.hero.secondaryCta);
const s=home.sections||{};for(const [field,selector] of Object.entries({servicesHeading:'#solutions h2',explorationEyebrow:'#work .studio-eyebrow',explorationHeading:'#work h2',explorationDescription:'#work .studio-section-header p',principleEyebrow:'#principles .loonlab-tags',approachHeading:'#approach h2',processEyebrow:'#process .loonlab-tags',processHeading:'#process h2',aboutDescription:'#about .studio-about-copy',insightsHeading:'#insights h2',faqHeading:'#faq h2',faqEyebrow:'#faq .studio-eyebrow'}))text(q(selector),s[field]);
if(s.principleHighlight!==undefined){const e=q('#principles h2');e.innerHTML=`<span class="studio-principle-liquid">${escape(s.principleHighlight)}</span> ${escape(s.principleBody)}`}
if(s.aboutHighlight!==undefined)q('#about h2').innerHTML=`<span class="text-span-93 studio-liquid-title">${escape(s.aboutHighlight)}</span><br>${escape(s.aboutHeading)}`;
setLink(q('#about a'),s.aboutCta);setLink(q('#approach a'),s.approachCta);
function repeated(items,selector,update){if(!items)return;const originals=all(selector),parent=originals[0]?.parentElement,proto=originals[0];if(!proto)return;originals.forEach(e=>e.remove());items.forEach((item,i)=>{const el=proto.cloneNode(true);update(el,item,i);parent.append(el)})}
repeated(s.approachCards,'#approach .div-block-32142222380',(el,d)=>{text(q('.loonlab-title-small',el),d.title);text(q('.loonbal-paragraph',el),d.description)});
repeated(s.processSteps,'.studio-process li',(el,d)=>{text(q('h3',el),d.title);text(q('p',el),d.description)});
(s.processTabs||[]).forEach((d,i)=>{const el=all('#process .tab-content')[i];if(!el)return;text(all('#process .w-tab-link .loonlab-text-tabs')[i],d.label);text(q('h3',el),d.title);text(q('.loonbal-paragraph',el),d.description);setLink(q('a',el),d.cta)});
const c=home.contact||{};for(const [field,selector] of Object.entries({eyebrow:'#contact .studio-contact-copy .studio-eyebrow',heading:'#contact h2',description:'#contact .studio-contact-copy p',submitLabel:'#project-form button[type=submit]'}))text(q(selector),c[field]);
for(const old of all('dialog[id^="service-"][id$="-details"],dialog[id^="study-"],dialog[id^="insight-"]'))old.remove();
const services=byType('service'),explorations=byType('exploration'),posts=byType('post');
repeated(services,'.studio-service-card',(el,d)=>{el.id=d.serviceAnchor||`service-${d.slug.current}`;q('h3',el).id=el.id+'-title';el.setAttribute('aria-labelledby',el.id+'-title');text(q('h3',el),d.title);text(q('p',el),d.summary);setImage(q('img',el),d.coverImage);const a=q('[data-dialog]',el);a.href='#'+dialogId(d);a.dataset.dialog=dialogId(d);a.setAttribute('aria-label','See more about '+d.title)});
repeated(explorations,'.studio-study',(el,d)=>{el.href='#'+dialogId(d);el.dataset.dialog=dialogId(d);text(q('h3',el),d.title);text(q('p',el),d.summary);text(q('.studio-tag',el),d.tag||'Studio exploration');setImage(q('img',el),d.coverImage)});
// Insights wrappers belong to a grid; clone the complete card so deletions remove empty columns.
repeated(posts,'#insights .div-block-32142222379',(el,d)=>{const a=q('.studio-article-link',el);a.href='#'+dialogId(d);a.dataset.dialog=dialogId(d);text(q('.loonlab-title-small',el),d.title);setImage(q('img',el),d.coverImage);text(q('.loonlab-post-info>:first-child',el),d.category);text(q('.loonlab-post-info>:last-child',el),`Studio note · ${d.readingMinutes||3} min read`)});
const insightTrack=q('#insights .div-block-32142222378');
insightTrack.id='homepage-posts';insightTrack.classList.add('studio-insights-track');insightTrack.setAttribute('tabindex','0');insightTrack.setAttribute('role','region');insightTrack.setAttribute('aria-label','Articles — scroll for more');
const insightControls=doc.createElement('div');insightControls.className='studio-insights-controls';insightControls.innerHTML=`<a class="studio-button secondary" href="/blog">View all articles</a><div class="studio-insights-navigation" hidden><span class="studio-insights-status" role="status" aria-live="polite"></span><button class="studio-button secondary studio-button-icon" type="button" aria-label="Previous articles" aria-controls="homepage-posts" data-post-direction="-1" disabled><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button><button class="studio-button secondary studio-button-icon" type="button" aria-label="Next articles" aria-controls="homepage-posts" data-post-direction="1" disabled><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button></div>`;insightTrack.after(insightControls);
if(!posts.length){insightTrack.removeAttribute('tabindex');insightTrack.textContent='New stories are on their way.'}
const carouselScript=doc.createElement('script');carouselScript.src='/scripts/insights-carousel.js?v=1';carouselScript.defer=true;doc.body.append(carouselScript);
for(const d of [...services,...explorations,...posts])doc.body.insertAdjacentHTML('beforeend',dialogHTML(d));
repeated(byType('faq'),'#faq details',(el,d)=>{text(q('summary',el),d.question);for(const child of [...el.children])if(child.tagName!=='SUMMARY')child.remove();el.insertAdjacentHTML('beforeend',richText(d.answer))});
const footerLogo=doc.createElement('img');footerLogo.src='/assets/brand/loon-trademark.svg';footerLogo.alt=settings.siteName||'Loon Studio';footerLogo.width=92;footerLogo.height=92;q('.studio-wordmark').replaceChildren(footerLogo);q('.studio-wordmark').setAttribute('aria-label',settings.siteName+' home');let brand=q('.navbar_brand img');if(settings.logo?.asset){if(!brand){brand=doc.createElement('img');q('.navbar_brand').replaceChildren(brand)}setImage(brand,settings.logo)}if(brand)brand.alt=settings.siteName+' home';text(q('.studio-footer-top>div p'),settings.footerDescription||settings.tagline);text(q('.studio-footer-bottom span'),settings.copyright);setLink(q('.loonlab-nav-cta'),settings.headerCta);
const nav=all('.navbar-6 a:not(.navbar_brand)');(settings.navigation||[]).forEach((d,i)=>{const index=Number(d.sourceKey?.replace('nav-','')??i),el=nav[index];if(!el)return;const name=q('.navbar_dropdown-list-link-name',el);if(name){text(name,d.label);text(q('.navbar_dropdown-list-link-description',el),d.description);el.href=safeUrl(d.href)}else setLink(el,d)});
(settings.dropdownLabels||[]).forEach((v,i)=>text(all('.navbar-6 .w-dropdown-toggle .loonlab-navlink')[i],v));
repeated(settings.footerGroups,'.studio-footer-top>nav',(el,d)=>{text(q('h3',el),d.title);el.setAttribute('aria-label',d.title);all('a',el).forEach(a=>a.remove());for(const v of d.links||[])el.insertAdjacentHTML('beforeend',`<a href="${escape(safeUrl(v.href))}"${v.dialogId?` data-dialog="${escape(v.dialogId)}"`:''}>${escape(v.label)}</a>`)});
repeated(settings.footerLinks,'.studio-footer-bottom>a',(el,d)=>setLink(el,d));
if(settings.socialLinks?.length){const group=doc.createElement('nav');group.setAttribute('aria-label','Social links');group.innerHTML=settings.socialLinks.map(v=>`<a href="${escape(safeUrl(v.href))}">${escape(v.label)}</a>`).join('');q('.studio-footer-bottom').append(group)}if(settings.contactEmail){const email=doc.createElement('a');email.href=safeUrl('mailto:'+settings.contactEmail);email.textContent=settings.contactEmail;q('.studio-footer-bottom').append(email)}
for(const page of settings.auxiliaryPages||[]){const d=q('#'+page.sourceKey);if(!d)continue;text(q('h2',d),page.title);const body=q('.studio-dialog-body',d);body.innerHTML=richText(page.body)+(page.cta?`<div class="studio-dialog-end">${ctaHTML(page.cta)}</div>`:'')}
// Keep former anchors reachable when an editor unpublishes a card, without showing stale content.
for(const [id,section] of [['brand-service','solutions'],['web-service','solutions'],['motion-service','solutions'],['study-brand','work'],['study-digital','work'],['study-motion','work'],['insight-ai','insights'],['insight-workflow','insights'],['insight-simplicity','insights'],['service-brand-details','solutions'],['service-web-details','solutions'],['service-motion-details','solutions']])if(!doc.getElementById(id)){const anchor=doc.createElement('span');anchor.id=id;anchor.setAttribute('aria-hidden','true');q('#'+section).prepend(anchor)}
const featuredSection=q('#featured-work')
const featuredProjects=[
  ['undp-van-long','Brand design, UX and website development for the Van Long community tourism project.'],
  ['elc','Website audit, UX design and development for English Language Company, a language school with operations in Australia and Malaysia.'],
  ['dfetech','Copywriting, UX design and a Framer website that makes engineering services easier to explore.'],
].map(([slug,summary])=>({project:documents.find(d=>d._type==='workProject'&&d.slug?.current===slug),summary}))
  .filter(({project})=>project&&!project.seo?.noIndex)
if(featuredProjects.length){
  q('.studio-grid',featuredSection).innerHTML=featuredProjects.map(({project,summary})=>{
    const src=imageUrl(project.coverImage,800)
    return `<a class="studio-study" href="/work/${escape(project.slug.current)}">
      ${src?`<div class="studio-study-visual"><img src="${escape(src)}" alt="${escape(project.coverImage.alt)}" width="1200" height="900" loading="lazy" decoding="async"></div>`:''}
      <div><h3>${escape(project.title)}</h3><p>${escape(summary)}</p></div>
      <span class="studio-inline-link">View project</span>
    </a>`
  }).join('')
}else featuredSection.remove()

connectBlogNavigation(doc)
const mainNav=q('.navbar-6 ul.navbar_link-group')
const mainLinks=all(':scope > li > a',mainNav)
const existingWork=mainLinks.filter(link=>/^\/work\/?$/.test(link.getAttribute('href')))
const workLink=existingWork[0]
if(workLink){
  setLink(workLink,{label:'Work',href:'/work'})
  for(const duplicate of existingWork.slice(1))duplicate.closest('li').remove()
}else{
  const item=doc.createElement('li')
  item.className='navbar_link-list-item'
  item.innerHTML='<a class="loonlab-navlink-1 w-nav-link" href="/work">Work</a>'
  const blogLink=mainLinks.find(link=>link.getAttribute('href')==='/blog')
  if(blogLink)blogLink.closest('li').before(item)
  else mainNav.append(item)
}

if(webServicePath){
  for(const link of all('.navbar-6 a[href="#web-service"],.studio-footer a[href="#web-service"],#web-service .studio-service-cta')){
    link.setAttribute('href',webServicePath)
    link.removeAttribute('data-dialog')
  }
}
const seo={...(settings.seo||{}),...(home.seo||{})};applySEO(doc,seo);validateLinks(doc);return{html:dom.serialize(),documents:doc,posts};}
export function applySEO(doc,seo={}){if(seo.title)doc.title=seo.title;for(const [selector,value] of [['meta[name="description"]',seo.description],['meta[property="og:title"]',seo.title],['meta[name="twitter:title"]',seo.title],['meta[property="og:description"]',seo.description],['meta[property="twitter:description"]',seo.description]]){const el=doc.querySelector(selector);if(el&&value)el.content=value}if(seo.shareImage){const src=imageUrl(seo.shareImage);for(const property of ['og:image','twitter:image']){let m=doc.querySelector(`meta[property="${property}"]`);if(!m){m=doc.createElement('meta');m.setAttribute('property',property);doc.head.append(m)}m.content=src}}}
export function validateLinks(doc){const missing=[...doc.querySelectorAll('a[href^="#"]')].map(e=>e.getAttribute('href').slice(1)).filter(id=>id&&!doc.getElementById(id));if(missing.length)throw Error('Broken content anchors: '+[...new Set(missing)].join(', '));for(const a of doc.querySelectorAll('.studio-service-cta'))if(!a.getAttribute('aria-label')?.includes(a.textContent.trim()))throw Error('Service accessible name mismatch')}
export function renderArticle(homeHtml,post,siteUrl,allPosts=[],{type='blog'}={}){
  const dom=new JSDOM(homeHtml),doc=dom.window.document,main=doc.querySelector('main'),contact=doc.querySelector('#contact').cloneNode(true)
  const isWork=type==='work',archivePath=isWork?'/work':'/blog',articlePath=isWork?'/work/':'/insights/'
  const projectImages=isWork&&post.slug.current==='undp-van-long'
  const canonicalUrl=siteUrl+articlePath+post.slug.current
  const validDate=post.publishedAt&&!Number.isNaN(Date.parse(post.publishedAt))
  const dateLabel=validDate?new Date(post.publishedAt).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}):''
  const category=post.category||(isWork?'Projects':'Studio notes'),minutes=Math.max(1,Number(post.readingMinutes)||3)
  const normalize=value=>String(value||'').replace(/\s+/g,' ').trim()
  let blocks=[...(post.body||[])]
  // Existing imports use the opening paragraph as their excerpt; show that copy once in the hero.
  if(post.excerpt&&blocks[0]?._type==='block'&&normalize(blocks[0].children?.map(s=>s.text||'').join(''))===normalize(post.excerpt))blocks=blocks.slice(1)
  if(!blocks.some(b=>b.style==='h2'))blocks=blocks.map(b=>b.style==='h3'?{...b,style:'h2'}:b)
  const bodyDoc=new JSDOM('<div class="studio-article-body">'+richText(blocks,projectImages)+'</div>').window.document
  const body=bodyDoc.querySelector('.studio-article-body'),used=new Set(),headings=[]
  for(const h of body.querySelectorAll('h2,h3')){const base=h.textContent.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'section';let id=base,n=2;while(used.has(id))id=base+'-'+n++;used.add(id);h.id='post-'+id;headings.push({id:h.id,title:h.textContent,level:h.tagName})}
  const toc=headings.length?`<aside class="studio-post-aside"><details class="studio-post-toc" open><summary>On this page</summary><nav aria-label="Article contents">${headings.map(h=>`<a href="#${escape(h.id)}"${h.level==='H3'?' class="studio-post-toc-sub"':''}>${escape(h.title)}</a>`).join('')}</nav></details></aside>`:''
  const shareIcon='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m0 12a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-1 1" transform="translate(1 0) scale(.9)"/></svg>'
  const image=post.coverImage,src=imageUrl(image,1600),cover=src?`<figure class="studio-post-cover"><img src="${escape(src)}" srcset="${[480,800,1200,1600].map(w=>`${escape(imageUrl(image,w))} ${w}w`).join(', ')}" sizes="(max-width: 767px) calc(100vw - 40px), min(1080px, 90vw)" width="1200" height="${projectImages?900:675}" alt="${escape(image?.alt||'')}" loading="eager" fetchpriority="high" decoding="async"></figure>`:''
  const byline=isWork?'<span>Project</span>':`${post.author?`<span>By ${escape(post.author)}</span>`:''}<span>${minutes} min read</span>`
  main.replaceChildren();main.classList.add('studio-post-main');doc.documentElement.classList.add('studio-reading-page')
  const article=doc.createElement('article');article.className='studio-article-page';if(projectImages)article.classList.add('studio-van-long');article.id='article';article.setAttribute('aria-labelledby','post-title')
  article.innerHTML=`<div class="studio-container"><header class="studio-post-header"><div class="studio-post-meta">${validDate?`<time datetime="${escape(post.publishedAt)}">${escape(dateLabel)}</time>`:''}<a href="${archivePath}?category=${encodeURIComponent(category)}">${escape(category)}</a></div><h1 class="studio-page-title" id="post-title">${escape(post.title)}</h1>${post.excerpt?`<p class="studio-post-deck">${escape(post.excerpt)}</p>`:''}</header><div class="studio-post-tools"><div class="studio-post-byline">${byline}</div><div class="studio-post-share"><button type="button" class="studio-button secondary studio-post-share-button" data-article-share>${shareIcon}<span>Share</span></button><span class="studio-post-share-status" role="status" aria-live="polite" data-share-status></span><input type="text" class="studio-post-share-url" readonly aria-label="${isWork?'Project':'Article'} link" data-share-url hidden></div></div>${cover}<div class="studio-post-reading${headings.length?'':' studio-post-no-toc'}">${toc}<div class="studio-post-content">${body.outerHTML}<div class="studio-post-back"><a class="studio-inline-link" href="${archivePath}">${isWork?'Back to all projects':'Back to all insights'}</a></div></div></div></div>`
  main.append(article)
  const related=allPosts.filter(p=>p._id!==post._id&&p.slug.current!==post.slug.current).sort((a,b)=>Number(b.category===category)-Number(a.category===category)||(Date.parse(b.publishedAt||b._createdAt)||0)-(Date.parse(a.publishedAt||a._createdAt)||0)).slice(0,3)
  if(related.length){const section=doc.createElement('section');section.className='studio-related';section.setAttribute('aria-labelledby','related-heading');section.innerHTML=`<div class="studio-container"><div class="studio-related-header"><h2 id="related-heading">${isWork?'More projects':'Keep reading'}</h2><a class="studio-button secondary" href="${archivePath}">${isWork?'View all projects':'View all'}</a></div><div class="studio-related-grid" data-count="${related.length}">${related.map(p=>`<article class="studio-related-card"><a href="${articlePath}${escape(p.slug.current)}"><div class="studio-related-media"><img src="${escape(imageUrl(p.coverImage,1000))}" alt="${escape(p.coverImage?.alt||'')}" width="1200" height="900" loading="lazy" decoding="async"></div><h3>${escape(p.title)}</h3><div class="studio-blog-meta"><span class="studio-blog-category">${escape(p.category||(isWork?'Projects':'Studio notes'))}</span>${p.publishedAt&&!Number.isNaN(Date.parse(p.publishedAt))?`<time datetime="${escape(p.publishedAt)}">${escape(new Date(p.publishedAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}))}</time>`:`<span>${Math.max(1,Number(p.readingMinutes)||3)} min read</span>`}</div></a></article>`).join('')}</div></div>`;main.append(section)}
  main.append(contact)
  for(const d of doc.querySelectorAll('dialog'))if(!['resources','collaborate','privacy','copy-fallback'].includes(d.id))d.remove()
  for(const a of doc.querySelectorAll('a[href^="#"]')){const id=a.getAttribute('href').slice(1);if(!doc.getElementById(id)||id==='top')a.setAttribute('href','/'+a.getAttribute('href'))}
  for(const a of doc.querySelectorAll(`.navbar-6 a[href="${archivePath}"]`))a.setAttribute('aria-current','location')
  doc.querySelectorAll('script[src*="hero-sand"]').forEach(e=>e.remove());for(const script of [...doc.head.querySelectorAll('script')])if(script.textContent.includes('studio-sand-pending'))script.remove()
  const script=doc.createElement('script');script.src='/scripts/post.js?v=1';script.defer=true;doc.body.append(script)
  applySEO(doc,{title:post.seo?.title||post.title+' — Loon Studio',description:post.seo?.description||post.excerpt,shareImage:post.seo?.shareImage||post.coverImage})
  const canonical=doc.createElement('link');canonical.rel='canonical';canonical.href=canonicalUrl;doc.head.append(canonical)
  if(isWork)doc.querySelectorAll('.studio-post-meta a,.studio-related .studio-blog-category').forEach(node=>node.remove())
  return dom.serialize()
}

export function connectBlogNavigation(doc){for(const a of doc.querySelectorAll('.navbar-6 a,footer nav a'))if(a.getAttribute('href')==='#about'&&a.textContent.trim()==='About')a.setAttribute('href','/about');for(const a of doc.querySelectorAll('.navbar-6 a,footer nav a'))if(a.getAttribute('href')==='#insights'&&['Blog','Insights'].includes(a.textContent.trim()))a.setAttribute('href','/blog')}

export function renderHomeWorkCovers(html) {
  const dom = new JSDOM(html)
  const covers = [
    ['undp-van-long', 'van-long.svg', 62, 44],
    ['elc', 'elc.png', 732, 240],
    ['dfetech', 'dfetech.png', 800, 400],
  ]
  for (const [slug, file, width, height] of covers) {
    const visual = dom.window.document.querySelector(`#featured-work a[href="/work/${slug}"] .studio-study-visual`)
    if (!visual) continue
    visual.classList.add('studio-brand-cover', 'studio-brand-cover-' + slug)
    visual.innerHTML = `<img src="/assets/work-covers/${file}" alt="${escape(visual.closest('a').querySelector('h3').textContent)}" width="${width}" height="${height}" loading="lazy" decoding="async">`
  }
  return dom.serialize()
}
