# Editing Loon Studio with Sanity

Studio: https://loon-studio-cms.vercel.app/structure
Website: https://new-loon-studio.vercel.app/
Project/dataset: eeqvvhno / production.

## What is connected

Published homepage copy, services, lab explorations, insights, FAQs, navigation/footer and information popups are rendered at build time. Editorial images are Sanity assets. Canvas effects, process motion files, layout, demo-form safety labels and runtime notices remain code-owned.

Home and settings use fixed document IDs. Other content uses Sanity IDs. Read-only `sourceKey` keeps original popup/hash URLs intact. Adding/removing published records updates cards on the next build. Blog posts additionally have /insights/:slug pages; existing popup links still work. Changing a published post slug changes its page URL: add a permanent redirect before renaming a public URL.

## Editorial workflow

1. Edit an existing document in Studio, or create a service/exploration/post/FAQ.
2. Add title, unique slug (for services/explorations/posts), content and feature image with alt text. Set display order for homepage cards.
3. Publish. Draft edits are never used in public builds.
4. The website reads the published snapshot during the next Vercel deployment. The enabled Sanity webhook "Loon website — published content" calls the website Deploy Hook on published create/update/delete. Draft changes do not trigger deployments. Allow time for Vercel to finish the build.
5. Check https://new-loon-studio.vercel.app/cms-version.json for build time and content counts.

The article date is display metadata, not a publication scheduler. Don't put secrets in CMS content: this dataset's published content is publicly readable. Media is delivered by Sanity's CDN; privacy copy has been updated accordingly.

## Website Vercel project

Root Directory: repository root. Build: npm run build. Install: npm ci. Output: dist. Configuration is committed in root vercel.json. The separate Studio Vercel project keeps Root Directory studio and its own configuration. No write token is needed for the public website build.

## Automatic deployments

Create a Deploy Hook in the *website* Vercel project, Settings → Git, branch main. In Sanity Manage → API → Webhooks, create a POST webhook for production with Create/Update/Delete, drafts/versions disabled, and filter:

```groq
_type in ["homePage", "siteSettings", "service", "exploration", "post", "faq"]
```

Use the Deploy Hook URL as destination. Treat it as a secret; don't commit it or paste it into public Studio fields. A failed build leaves the previous successful website live. Monitor webhook delivery in Sanity and deployments in Vercel.

## Development and migration

npm ci; npm run build; npm run test:cms. Build fails if Sanity is unavailable or required singleton content is missing; it does not silently fall back to stale HTML. Source layout is templates/index.html; content is in CMS. Root index.html remains the pre-CMS source snapshot and isn't the deployed output.

Migration plan: migration/PLAN.md. Extract with npm run cms:extract. Import via `cd studio && npx sanity exec import-content.cjs --with-user-token`. The importer uses createIfNotExists, so rerunning does not overwrite editor changes. Local snapshots, manifest and reports are gitignored. Never copy migration data, credentials or Studio source into dist.

Migration completed: see ../migration/RESULTS.md. Automatic deployment webhook is enabled and was tested successfully.

## Blog listing

The Blog page is /blog. Navigation and article back links point to the listing. It reuses the homepage navbar, contact banner, footer, branding and entrance animation. Categories come from published posts. Search, category filtering, chronological/alphabetical sorting and grid/list views work client-side over statically rendered content; URL parameters preserve the selected view. Load more appears above nine matching articles. Without JavaScript all published posts remain readable.

To choose the large leading story, enable "Bài nổi bật trên trang Blog" in a post. If several posts are marked, the newest marked one leads; if none are marked, the first item by display order leads. Set the Blog eyebrow, heading and description under Cài đặt chung → Trang Blog. The existing Publish → Vercel workflow updates this page and article pages together.

## Homepage article carousel

Every published `post` appears in the homepage “Explore more” carousel and in `/blog`. Create a document in **Bài viết**, fill the title, generated slug, excerpt, cover image/alt text, category, body and reading time, then **Publish**. The existing Sanity webhook triggers a fresh Vercel build. Drafts stay off the public site. Homepage ordering follows **Thứ tự hiển thị** ascending (smaller values first); the “featured” switch controls the Blog page highlight only.

Desktop shows three cards, tablet two, and mobile one card plus a preview of the next. Previous/next controls disable at the ends; touch scrolling, trackpad scrolling and keyboard arrows work without autoplay. With three published posts all cards fit on desktop, so both arrows are disabled until another post is published. “View all articles” opens `/blog`.

## About page

`/about` reuses the published homepage navigation, contact form and footer. About copy and layout currently live in `scripts/about.mjs`; the founding context, two leadership roles and client assets come from `https://loonlab.co/about-us.html`. The leadership section features Sean (Founder / CEO) and Tony Tran (Design Director). About follows the supplied layout reference: centered introduction, a split vision section with the supplied logo-fluid asset, a centered statement followed by a wide studio image, a centered leadership heading with two profiles, and editorial principles rows. It shares homepage page/section padding, typography, button markup/chevrons and entrance timing; it does not reuse the homepage particle hero or service grid. The editorial copy follows the homepage positioning around human perspective, brand, web and motion. Shared homepage classes provide section spacing, headings, grids, process steps and buttons; the contact block is reused unchanged. The supplied portraits/team image are optimized WebP files under `assets/about/`. All 16 unique client logos were extracted from the old About page (its repeated ticker instances are deduplicated); source URLs and exact file hashes are recorded in `assets/about/clients/source.json`. The supplied logo fluid asset is isolated in a sandboxed iframe, throttled to 30fps and paused when offscreen; reduced motion renders a still frame. No external calendar embed or tracking scripts from the old page were imported.
