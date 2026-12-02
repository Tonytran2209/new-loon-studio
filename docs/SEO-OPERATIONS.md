# Loon Studio — SEO & domain operations

Canonical origin: **https://www.loonlab.co**. Reviewed 02/12/2026.

## Source and CMS

- Sanity → Cài đặt chung → Domain website chính (`siteSettings.siteUrl`). Vercel production `SITE_URL` must match. Build fails explicitly on a mismatch rather than silently emitting mixed domains.
- Home/About/Post → SEO: title, description, share image, noIndex. Blog → Cài đặt chung → Trang Blog → SEO trang Blog. Existing editorial fields/drafts are preserved.
- Defaults follow visible page content. No fabricated dates, ratings, business address, results or testimonials are added.
- Sanity Publish uses the existing global production webhook. Uploaded assets/drafts do not trigger a release. Frontend fetches at build time; the website custom domain does not need a credentialed CORS origin. Studio origins remain unchanged.

## Generated files and routes

- `scripts/seo.mjs`: one self-referencing canonical per page; unique page metadata; absolute social images and URLs; Organization/WebSite/WebPage graph, breadcrumbs, BlogPosting on articles. Real dates only.
- `scripts/build.mjs`: `/sitemap.xml` includes published Home, About, Blog and article pages, with valid CMS timestamps. noIndex pages are omitted. `/robots.txt` links the canonical sitemap.
- `/design-system`: noindex, follow. `/design-guide/*`: X-Robots-Tag noindex, follow. Do not disallow these in robots, since crawlers need to see noindex.
- Preview builds get noindex, follow and robots Disallow: /. Their canonical URLs still point to the production origin.
- Apex loonlab.co redirects to www via the existing Vercel project domain setting. A host redirect rule is present for new-loon-studio.vercel.app, preserving paths if the alias is attached again. At the audit date that former alias is not attached to the project and Vercel returns DEPLOYMENT_NOT_FOUND before app routing; it is not a live redirect. Existing about-us.html maps to /about. /index and /loon-lab consolidate to /.
- Service/exploration content currently lives in homepage sections/dialogs, not independent indexable pages. Do not add fake URLs to sitemap.

## Domain change procedure

1. Verify the new domain belongs to the intended Vercel project; choose one canonical hostname, redirect the alternative.
2. Update Sanity siteSettings.siteUrl and Vercel production SITE_URL together.
3. Update docs links and old-domain redirect destinations; keep valuable legacy URL mappings.
4. Run tests/build; verify live canonicals, JSON-LD, sitemap, robots, image URLs and redirects after deploy.
5. Verify ownership in Google Search Console, submit sitemap.xml and inspect representative URLs. Search engine indexing/rankings and structured-data display are not guaranteed by deployment alone.

## Checks

`npm run test:cms` includes SEO regression checks. `npm run build` must succeed. Inspect generated files for duplicated canonicals, stale hostnames, missing descriptions, relative social image URLs and inaccurate timestamps. Check 200/308/404 status behavior on the real deployment.

No new analytics, cookies, trackers or third-party submissions are added as part of this SEO setup.
