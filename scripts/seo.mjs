import {JSDOM} from 'jsdom'
import {imageUrl} from './cms.mjs'
export function normalizeSiteUrl(value){const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.pathname!=='/')throw Error('siteUrl must be an HTTPS origin');return u.origin}
export function finalizeSEO(html,{siteUrl,path='/',settings={},seo={},post,noIndex=false}){
 const doc=new JSDOM(html).window.document,url=siteUrl+(path==='/'?'/':path),name=settings.siteName||'Loon Studio'
 const absolute=value=>{try{const u=new URL(value,siteUrl);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}}
 const meta=(key,value,property=false)=>{doc.querySelectorAll(`meta[name="${key}"],meta[property="${key}"]`).forEach(x=>x.remove());if(!value)return;const m=doc.createElement('meta');m.setAttribute(property?'property':'name',key);m.content=value;doc.head.append(m)}
 const title=seo.title||doc.title||name,description=seo.description||doc.querySelector('meta[name="description"]')?.content||settings.seo?.description||'Brand, web and motion by Loon Studio.'
 doc.title=title;doc.documentElement.lang=path==='/design-system'?'vi':'en'
 meta('description',description);meta('robots',noIndex||seo.noIndex?'noindex, follow':'index, follow, max-image-preview:large')
 doc.querySelectorAll('link[rel="canonical"]').forEach(x=>x.remove());const canonical=doc.createElement('link');canonical.rel='canonical';canonical.href=url;doc.head.append(canonical)
 const image=seo.shareImage||post?.coverImage||settings.seo?.shareImage
 const share=absolute((image&&imageUrl(image,1200))||'/assets/editorial-v2/brand.jpg')
 for(const [key,value] of Object.entries({'og:title':title,'og:description':description,'og:url':url,'og:type':post?'article':'website','og:site_name':name,'og:locale':path==='/design-system'?'vi_VN':'en_US','og:image':share,'og:image:alt':image?.alt||'Loon Studio — brand, web and motion'}))meta(key,value,true)
 for(const [key,value] of Object.entries({'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':share,'twitter:image:alt':image?.alt||'Loon Studio — brand, web and motion'}))meta(key,value)
 const validDate=v=>typeof v==='string'&&!Number.isNaN(Date.parse(v))?new Date(v).toISOString():undefined
 for(const [key,value] of Object.entries({'article:published_time':post?validDate(post.publishedAt):undefined,'article:modified_time':post?validDate(post._updatedAt):undefined}))meta(key,value,true)
 for(const x of doc.querySelectorAll('link[rel="icon"],link[rel="shortcut icon"]'))x.remove();const icon=doc.createElement('link');icon.rel='icon';icon.type='image/svg+xml';icon.href='/assets/brand/loon-trademark.svg';doc.head.append(icon)
 // Replace inherited JSON-LD instead of leaking homepage entities onto article pages.
 doc.querySelectorAll('script[type="application/ld+json"]').forEach(x=>x.remove())
 const organization={'@type':'Organization','@id':siteUrl+'/#organization',name,url:siteUrl+'/',logo:{'@type':'ImageObject',url:siteUrl+'/assets/brand/loon-trademark.svg'}}
 const socials=(settings.socialLinks||[]).map(x=>absolute(x.href)).filter(Boolean);if(socials.length)organization.sameAs=socials
 const website={'@type':'WebSite','@id':siteUrl+'/#website',url:siteUrl+'/',name,publisher:{'@id':organization['@id']},inLanguage:'en'}
 const page={'@type':path==='/about'?'AboutPage':(path==='/blog'||path==='/work')?'CollectionPage':'WebPage','@id':url+'#webpage',url,name:title,description,isPartOf:{'@id':website['@id']},inLanguage:doc.documentElement.lang,primaryImageOfPage:{'@type':'ImageObject',url:share}}
 const graph=[organization,website,page]
 if(path!=='/'){const crumbs=[{name:'Home',item:siteUrl+'/'}];if(post){const work=path.startsWith('/work/');crumbs.push({name:work?'Work':'Blog',item:siteUrl+(work?'/work':'/blog')})};crumbs.push({name:post?.title||({ '/about':'About','/blog':'Blog','/work':'Work','/design-system':'Design System'}[path]||title),item:url});const breadcrumbs={'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:crumbs.map((x,i)=>({'@type':'ListItem',position:i+1,...x}))};page.breadcrumb={'@id':breadcrumbs['@id']};graph.push(breadcrumbs)}
 if(post){const author=post.author||name,work=path.startsWith('/work/');graph.push({'@type':work?'CreativeWork':'BlogPosting','@id':url+'#article',headline:post.title,description,image:[share],url,mainEntityOfPage:{'@id':page['@id']},author:author===name?{'@id':organization['@id']}:{'@type':'Person',name:author},publisher:{'@id':organization['@id']},datePublished:validDate(post.publishedAt),dateModified:validDate(post._updatedAt),articleSection:post.category,inLanguage:'en'})}
 const json=doc.createElement('script');json.type='application/ld+json';json.textContent=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c');doc.head.append(json)
 return doc.documentElement.outerHTML.replace(/^/,'<!doctype html>')
}
const xml=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export function sitemapXML(pages){return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.filter(p=>!p.noIndex).map(p=>'<url><loc>'+xml(p.url)+'</loc>'+(p.updatedAt&&!Number.isNaN(Date.parse(p.updatedAt))?'<lastmod>'+new Date(p.updatedAt).toISOString()+'</lastmod>':'')+'</url>').join('\n')+'\n</urlset>\n'}
