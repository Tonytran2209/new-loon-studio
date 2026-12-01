const {getCliClient}=require('sanity/cli');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const client=getCliClient({apiVersion:'2025-02-19'}).withConfig({useCdn:false,perspective:'raw'});
 const existing=await client.fetch('*[_id in ["aboutPage","drafts.aboutPage"]]{_id}');
 if(existing.length){console.log('About already exists; kept published content and drafts unchanged.');return;}
 const doc=JSON.parse(fs.readFileSync(path.join(__dirname,'about-content.json'),'utf8'));
 const root=path.resolve(__dirname,'..');
 async function upload(value){if(Array.isArray(value)){for(const item of value)await upload(item);return}if(!value||typeof value!=='object')return;if(value.localImage){const file=path.resolve(root,'.'+value.localImage);if(!file.startsWith(root+path.sep))throw Error('Asset outside repository');const asset=await client.assets.upload('image',fs.createReadStream(file),{filename:path.basename(file)});value.asset={_type:'reference',_ref:asset._id};delete value.localImage;}for(const item of Object.values(value))await upload(item)}
 await upload(doc);await client.createIfNotExists(doc);
 const saved=await client.getDocument('aboutPage');
 if(saved.leadership.length!==2||saved.clients.length!==16)throw Error('About verification failed');
 console.log('Published About: 2 leaders, 16 client logos, all current section content and SEO.');
})().catch(e=>{console.error(e.message);process.exitCode=1});
