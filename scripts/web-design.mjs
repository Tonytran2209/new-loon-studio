import {JSDOM} from 'jsdom'
import {escape, richText, safeUrl} from './cms.mjs'

export const webDesignPath = '/web-design-development'
export const webDesignSEO = {
  title: 'Web Design & Development — Loon Studio',
  description: 'Loon Studio designs and builds websites, from strategy and UX to responsive development and handoff.',
}

const deliverableIcons = {
  'Website strategy and information architecture': '<rect x="9" y="3" width="6" height="5" rx="1"/><path d="M12 8v5M5 16v-3h14v3"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/>',
  'Interface design and responsive development': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20m-13 3-3 3 3 3m6-6 3 3-3 3"/>',
  'Design systems, accessibility and handoff': '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
}
const defaultIcon = '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 3 3 5-6"/>'
const deliverableDetails = new Map([
  ['Website strategy and information architecture', {
    description: 'Define key visitor journeys, structure the pages and plan what each page needs to communicate.',
    image: 'strategy', alt: 'Illustrated website planning workspace with a sitemap and content notes',
  }],
  ['Interface design and responsive development', {
    description: 'Design and build layouts that adapt across screen sizes, with clear navigation and consistent components.',
    image: 'responsive', alt: 'One website layout illustrated in a desktop browser and on a phone',
  }],
  ['Design systems, accessibility and handoff', {
    description: 'Document the component system, check key accessibility requirements and prepare your team to take over.',
    image: 'handoff', alt: 'Illustrated component library showing controls, states and a color palette',
  }],
])
const webQuestions = [
  ['How do we choose a platform or CMS?', 'We look at who will edit the site, what they need to publish, and which integrations or hosting requirements are part of the brief. That helps narrow the choice before development.'],
  ['What happens to existing pages and URLs in a redesign?', 'We review the pages you need to keep and flag addresses that are likely to change. When migration is in scope, the URL map and redirects are part of the launch plan.'],
  ['What can our team expect at handoff?', 'We agree on handoff deliverables at the start. These can include component guidelines, a walkthrough of how to update content, and notes for maintaining the site.'],
]

export function renderWebDesign(homeHtml, service) {
  const dom = new JSDOM(homeHtml)
  const doc = dom.window.document
  const main = doc.querySelector('main')
  const work = main.querySelector('#featured-work')
  const process = main.querySelector('#process')
  const faq = main.querySelector('#faq')
  const contact = main.querySelector('#contact')
  const headline = service?.webPage?.headline?.trim() || 'Web Design & Development'
  const questions = service?.webPage?.faqs ?? webQuestions.map(([question, answer]) => ({question, answer}))
  const description = service?.summary?.trim() || 'Loon Studio brings content, interface design and responsive development together.'
  const ctaHref = escape(safeUrl(service?.cta?.href, '#contact'))
  const ctaLabel = escape(service?.cta?.label?.trim() || 'Start a web brief')
  const deliverables = (service?.deliverables || []).map(item => item.trim()).filter(Boolean)

  main.classList.add('studio-web-service')
  main.innerHTML = `
    <section class="studio-section studio-web-service-hero" aria-labelledby="web-design-title">
      <iframe class="studio-web-service-art" src="/assets/motion/web-pixel-fluid.html" title="Pixel Fluid background" aria-hidden="true" tabindex="-1" sandbox="allow-scripts"></iframe>
      <div class="studio-container studio-web-service-intro">
        <a class="studio-inline-link" href="/#solutions">Solutions</a>
        <h1 class="studio-page-title" id="web-design-title">${escape(headline)}</h1>
        <p>${escape(description)}</p>
        <div class="studio-web-service-actions">
          <a class="studio-button" href="${ctaHref}">${ctaLabel}</a>
          <a class="studio-button secondary" href="${work ? '#featured-work' : '/work'}">View web projects</a>
        </div>
      </div>
    </section>
    ${deliverables.length ? `<section class="studio-section studio-web-service-deliverables" aria-labelledby="web-deliverables-title">
      <div class="studio-container">
        <div class="studio-web-service-section-intro">
          <h2 id="web-deliverables-title">What we deliver</h2>
          ${richText(service.body)}
        </div>
        <ul class="studio-web-delivery-rows" role="list">${deliverables.map(item => {
          const detail = deliverableDetails.get(item)
          return `<li class="studio-web-delivery-row">
            <div class="studio-web-delivery-copy">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Object.hasOwn(deliverableIcons, item) ? deliverableIcons[item] : defaultIcon}</svg>
              <h3>${escape(item)}</h3>
              ${detail ? `<p>${escape(detail.description)}</p>` : ''}
            </div>
            ${detail ? `<img class="studio-web-delivery-image" src="/assets/services/web-deliver-${detail.image}.jpg" alt="${escape(detail.alt)}" width="1672" height="941" loading="lazy" decoding="async">` : ''}
          </li>`
        }).join('')}</ul>
      </div>
    </section>` : ''}`

  if (work) {
    work.querySelector('h2').textContent = 'Selected web projects'
    work.querySelector('.studio-grid').classList.add('studio-web-service-cases')
    for (const link of work.querySelectorAll('.studio-study')) {
      const copy = link.querySelector('h3').parentElement
      copy.classList.add('studio-web-service-case-copy')
      copy.append(link.querySelector('.studio-inline-link'))
      const image = link.querySelector('img')
      if (image?.src.startsWith('https://cdn.sanity.io/')) {
        const src = new URL(image.src)
        image.srcset = [480, 800, 1200].map(width => {
          src.searchParams.set('w', width)
          return `${src.href} ${width}w`
        }).join(', ')
        image.sizes = '(max-width: 767px) calc(100vw - 40px), (min-width: 1440px) 810px, 58vw'
      }
    }
  }
  if (faq) {
    faq.querySelector('h2').textContent = 'Web design & development FAQs'
    faq.querySelector('.studio-faq').insertAdjacentHTML('afterbegin', questions.filter(item => item.question?.trim() && item.answer?.trim()).map(({question, answer}) =>
      `<details><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`
    ).join(''))
  }
  main.append(...[work, process, faq, contact].filter(Boolean))

  for (const dialog of doc.querySelectorAll('dialog')) {
    if (!['resources', 'collaborate', 'privacy', 'copy-fallback'].includes(dialog.id)) dialog.remove()
  }
  for (const link of doc.querySelectorAll('a[href^="#"]')) {
    if (!doc.getElementById(link.hash.slice(1))) link.setAttribute('href', '/' + link.hash)
  }
  for (const script of doc.querySelectorAll('script')) {
    if (/^\/scripts\/(hero-sand|entrance|vision-motion|insights-carousel)\.js\b/.test(script.getAttribute('src') || '') ||
      script.textContent.includes('studio-sand-pending')) script.remove()
  }
  doc.querySelector('link[href^="/styles/site.css"]').href = '/styles/site.css?v=web-service-deliverables'
  return dom.serialize()
}
