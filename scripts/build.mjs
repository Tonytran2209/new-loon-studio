import {readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createClient} from '@sanity/client'
import {renderHomepage,renderArticle,renderHomeWorkCovers} from './cms.mjs'
import {renderBlog,renderWork} from './blog.mjs'
import {renderAbout} from './about.mjs'
import {renderDesignSystem} from './design-system.mjs'
import {renderWebDesign,webDesignPath,webDesignSEO} from './web-design.mjs'
import {finalizeSEO,normalizeSiteUrl,sitemapXML} from './seo.mjs'
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
const client=createClient({projectId:process.env.SANITY_PROJECT_ID||'eeqvvhno',dataset:process.env.SANITY_DATASET||'production',apiVersion:'2025-02-19',useCdn:false,perspective:'published',token:process.env.SANITY_READ_TOKEN||undefined,requestTagPrefix:'loon-build'})
const querySource=await readFile(path.join(root,'scripts/sanity-queries.ts'),'utf8');const query=querySource.match(/defineQuery\(`([\s\S]*?)`\)/)?.[1];if(!query)throw Error('Missing website content query')
const documents=process.env.CMS_FIXTURE?JSON.parse(await readFile(process.env.CMS_FIXTURE,'utf8')):await client.fetch(query)
for(const type of ['service','exploration','post','workProject']){const used=new Set();for(const d of documents.filter(d=>d._type===type)){if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug?.current||''))throw Error(`Invalid ${type} slug: ${d._id}`);if(used.has(d.slug.current))throw Error(`Duplicate ${type} slug: ${d.slug.current}`);used.add(d.slug.current)}}
const settings=documents.find(d=>d._type==='siteSettings')||{},home=documents.find(d=>d._type==='homePage')||{},about=documents.find(d=>d._type==='aboutPage')||{}
const siteUrl=normalizeSiteUrl(settings.siteUrl||process.env.SITE_URL||'https://www.loonlab.co')
if(settings.siteUrl&&process.env.SITE_URL&&normalizeSiteUrl(settings.siteUrl)!==normalizeSiteUrl(process.env.SITE_URL))throw Error('Sanity siteUrl and SITE_URL must match')
const preview=process.env.VERCEL_ENV==='preview'
const measurementId=process.env.VERCEL_ENV==='production' ? (process.env.GA4_MEASUREMENT_ID ?? 'G-JT4B5BQT4J').trim() : ''
if(measurementId&&!/^G-[A-Z0-9]+$/.test(measurementId))throw Error('Invalid GA4_MEASUREMENT_ID')
const seoHTML=(html,path,seo,post)=>finalizeSEO(html,{siteUrl,path,settings,seo,post,noIndex:preview||path==='/design-system'})
let template=await readFile(path.join(root,'templates/index.html'),'utf8')
if(measurementId){
 const marker='<!-- GA4 with cookie consent -->'
 if(!template.includes(marker))throw Error('Missing GA4 template marker')
 template=template.replace(marker,`<script async src="https://cdn.iubenda.com/cs/iubenda_cs.js" charset="UTF-8"></script>
<script type="text/plain" class="_iub_cs_activate" data-iub-purposes="4">
window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${measurementId}',{allow_google_signals:false,allow_ad_personalization_signals:false});
const googleTag=document.createElement('script');
googleTag.async=true;
googleTag.src='https://www.googletagmanager.com/gtag/js?id=${measurementId}';
document.head.append(googleTag);
</script>`)
}
const webService=documents.find(d=>d._type==='service'&&d.serviceAnchor==='web-service')
const {html,posts}=renderHomepage(template,documents,{webServicePath:webService?webDesignPath:undefined}),workProjects=documents.filter(d=>d._type==='workProject')
const dist=path.join(root,'dist');await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true})
// Explicit allowlist ensures Studio source, credentials and migration backups never enter the public build.
for(const name of ['assets','styles','scripts','cdn.prod.website-files.com','cdnjs.cloudflare.com','d3e54v103j8qbb.cloudfront.net'])await cp(path.join(root,name),path.join(dist,name),{recursive:true,filter:source=>name!=='scripts'||source===path.join(root,'scripts')||source.endsWith('.js')})
await writeFile(path.join(dist,'index.html'),seoHTML(renderHomeWorkCovers(html),'/',{...settings.seo,...home.seo}));await writeFile(path.join(dist,'loon-lab.html'),seoHTML(renderHomeWorkCovers(html),'/',{...settings.seo,...home.seo}))
await mkdir(path.join(dist,'blog'),{recursive:true});await writeFile(path.join(dist,'blog/index.html'),seoHTML(renderBlog(html,posts,settings,siteUrl),'/blog',settings.blog?.seo||{}))
await mkdir(path.join(dist,'work'),{recursive:true});await writeFile(path.join(dist,'work/index.html'),seoHTML(renderWork(html,workProjects,settings,siteUrl),'/work',settings.work?.seo||{}))
await mkdir(path.join(dist,'about'),{recursive:true});await writeFile(path.join(dist,'about/index.html'),seoHTML(renderAbout(html,siteUrl,about),'/about',about.seo||{}))
await mkdir(path.join(dist,'design-system'),{recursive:true});await writeFile(path.join(dist,'design-system/index.html'),seoHTML(renderDesignSystem(html,siteUrl,about),'/design-system',{}))
if(webService){
 await mkdir(path.join(dist,webDesignPath),{recursive:true})
 await writeFile(path.join(dist,webDesignPath,'index.html'),seoHTML(renderWebDesign(html,webService),webDesignPath,{...webDesignSEO,...webService.seo}))
}
await cp(path.join(root,'docs/design-guide'),path.join(dist,'design-guide'),{recursive:true})
for(const post of posts){const folder=path.join(dist,'insights',post.slug.current);await mkdir(folder,{recursive:true});await writeFile(path.join(folder,'index.html'),seoHTML(renderArticle(html,post,siteUrl,posts),'/insights/'+post.slug.current,post.seo||{},post))}
for(const project of workProjects){const folder=path.join(dist,'work',project.slug.current);await mkdir(folder,{recursive:true});await writeFile(path.join(folder,'index.html'),seoHTML(renderArticle(html,project,siteUrl,workProjects,{type:'work'}),'/work/'+project.slug.current,project.seo||{},project))}
const pages=[{url:siteUrl+'/',updatedAt:home._updatedAt,noIndex:home.seo?.noIndex},{url:siteUrl+'/about',updatedAt:about._updatedAt,noIndex:about.seo?.noIndex},{url:siteUrl+'/blog',updatedAt:[settings._updatedAt,...posts.map(p=>p._updatedAt)].filter(Boolean).sort().at(-1),noIndex:settings.blog?.seo?.noIndex},{url:siteUrl+'/work',updatedAt:[settings._updatedAt,...workProjects.map(p=>p._updatedAt)].filter(Boolean).sort().at(-1),noIndex:settings.work?.seo?.noIndex},...workProjects.map(p=>({url:siteUrl+'/work/'+p.slug.current,updatedAt:p._updatedAt,noIndex:p.seo?.noIndex})),...posts.map(p=>({url:siteUrl+'/insights/'+p.slug.current,updatedAt:p._updatedAt,noIndex:p.seo?.noIndex}))]
if(webService)pages.push({url:siteUrl+webDesignPath,updatedAt:webService._updatedAt,noIndex:webService.seo?.noIndex})
await writeFile(path.join(dist,'sitemap.xml'),sitemapXML(preview?[]:pages))
await writeFile(path.join(dist,'robots.txt'),preview?'User-agent: *\nDisallow: /\n':'User-agent: *\nAllow: /\nSitemap: '+siteUrl+'/sitemap.xml\n')
await writeFile(path.join(dist,'cms-version.json'),JSON.stringify({builtAt:new Date().toISOString(),commit:process.env.VERCEL_GIT_COMMIT_SHA||null,counts:documents.reduce((r,d)=>(r[d._type]=(r[d._type]||0)+1,r),{}),posts:posts.map(p=>p.slug.current),workProjects:workProjects.map(p=>p.slug.current)}))
console.log(`Built CMS homepage, ${posts.length} articles and ${workProjects.length} Work projects from ${documents.length} published documents.`)
