import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {JSDOM} from 'jsdom'
import {renderHomepage} from '../scripts/cms.mjs'
import {renderAbout,clientLogos} from '../scripts/about.mjs'
const template=readFileSync('templates/index.html','utf8'),docs=JSON.parse(readFileSync('migration/extracted/content.json','utf8'))
test('About preserves story, team, philosophy and all unique client logos',()=>{const home=renderHomepage(template,docs),d=new JSDOM(renderAbout(home.html,'https://example.com')).window.document;assert.equal(d.querySelectorAll('h1').length,1);for(const text of ['established in 2021','BON','Sean','Tony Tran','Hoai Thu','Elegance in Design','User-Centric Approach','Focus on Essentials','Adaptability and Growth'])assert(d.body.textContent.includes(text),text);assert.equal(d.querySelectorAll('.studio-about-logo-grid img').length,16);assert.equal(new Set(clientLogos.map(l=>l.src)).size,16);for(const image of d.querySelectorAll('.studio-about-main img'))assert(existsSync('.'+image.getAttribute('src')),image.src);for(const a of d.querySelectorAll('a[href^="#"]'))assert(d.getElementById(a.hash.slice(1)),a.href);assert.equal(d.querySelector('link[rel=canonical]').href,'https://example.com/about');assert.equal(d.querySelector('.navbar-6 a[href="/about"]').getAttribute('aria-current'),'page');assert(d.querySelector('#project-form'));assert(!d.querySelector('script[src*="hero-sand"]'))})
test('client assets match the exact source downloads with no missing logo',()=>{const manifest=JSON.parse(readFileSync('assets/about/clients/source.json','utf8'));assert.equal(manifest.uniqueLogos,16);for(const item of manifest.logos)assert.equal(createHash('sha256').update(readFileSync(item.path)).digest('hex'),item.sha256);assert.equal(new Set(manifest.logos.map(i=>i.url)).size,16)})
