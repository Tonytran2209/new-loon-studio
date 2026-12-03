# Loon Studio — instructions for AI agents

## Read before changing UI

1. Read [Design Guide index](docs/design-guide/README.md).
2. Read the relevant topic files under `docs/design-guide/` and [motion, interaction and accessibility](docs/design-guide/10-motion-accessibility.md).
3. Inspect the current component markup and the **final CSS cascade**, including later overrides in `styles/site.css`. Compare with the existing homepage and `/design-system`.
4. For Sanity work, also read [Studio instructions](studio/AGENTS.md).

The user's explicit instructions take priority. A reference screenshot does not replace Loon's visual system unless the user requests that change. Follow the guide, not the exact homepage layout: new pages may have their own composition.

## UI contracts

- Reuse `--studio-*` tokens and established classes. Inter is the main typeface; blue `#146EF5` is the action color. Do not substitute other fonts, pill CTAs, bold display headings or arbitrary brand colors.
- Controls: 44px height, 10px radius, 16px horizontal padding, 8px icon gap. Primary CTA uses the existing shadow; secondary is flat. Blog filter text stays weight 400.
- Align navbar, section containers and footer to the shared 1440px border-box maximum and `--studio-page-gutter`. Avoid duplicated horizontal padding.
- Preserve actual responsive rules: 991/767px for main layouts, 600px for the insights carousel, 479/420px for narrow-screen exceptions. Do not invent 1024/1280px breakpoints to match unrelated references.
- Leadership photos stay 3:4 on all screens; logos use contain. Logo grid: one 1px border + 1px gaps, container padding 0. Principle cards retain the light surface, blue 24px icon above the heading, and no shadow.
- Keep existing motion and accessibility contracts: semantic text under decorative canvas, reduced-motion fallback, pause offscreen/background, keyboard focus, touch alternatives and correct link/button semantics.
- Webflow owns menu/tab state. Use its close mechanism; preserve outside dismissal including menu side padding and iframe areas. Do not add a competing open-state controller.
- Never invent client logos, testimonials, results, personal profile URLs or successful network submissions. The contact form uses api/contact.js and server/contact.mjs. Public contactForm templates define fields; homePage.contact.form selects the active published form. Runtime GET only returns public configuration; per-form email overrides stay in contact.settings. Preserve answer snapshots and validate against the server-selected form revision. Save submissions only under private contacts.* IDs; contact.settings is private. Never publish contact data through website GROQ or editorial webhooks.

## Source ownership

- Edit homepage source in `templates/index.html`; do not edit generated `dist/`, root HTML snapshots, or vendored Webflow files as the primary fix.
- Shared UI: `styles/site.css`, `scripts/site.js`. Page rendering: `scripts/about.mjs`, `scripts/about-content.mjs`, `scripts/blog.mjs`, `scripts/cms.mjs`. Build entry: `scripts/build.mjs`.
- Editorial content, portraits, client logos and LinkedIn URLs are managed in Sanity. Do not replace published CMS content with template defaults or overwrite drafts during setup/migration.
- A common production webhook covers all published editorial document types. Do not reintroduce a per-page/type allowlist. New page types still need schema, query and frontend rendering.
- Keep changes scoped to the request. Do not silently restyle unrelated components, migrate hosting, replace the CMS or publish unrelated local files.

## Keep the guide in sync

When an approved change modifies a reusable rule:

1. Update the implementation and `scripts/design-system-data.mjs`.
2. Update matching specimens in `scripts/design-system.mjs` if needed.
3. Run `node scripts/write-design-guide.mjs` (Node + Python 3). This generates Markdown and the ZIP; do not independently edit generated topic tables.
4. Review the generated guide, including `docs/design-guide/DESIGN-GUIDE.md` and the ZIP. Keep `docs/UI-DESIGN-GUIDE.md` as the entry link.
5. Run `npm run build` to generate `/design-system` and its downloads. Documentation-only changes do not require rebuilding when they cannot affect generated assets.

## Verification and handoff

- Run `node --check` for changed browser JavaScript. Run `npm run test:cms` when rendering, CMS integration or shared interaction behavior changes; run `npm run build` for page/build changes.
- For visual or interaction changes, verify the affected behavior in a supported browser at a relevant desktop and mobile width. Include touch/keyboard/reduced-motion checks when affected. A successful deployment or syntax check alone does not prove an interaction works.
- Confirm no horizontal overflow, missing assets, broken anchors/downloads or unintended layout shifts. Use the guide's responsive matrix for broad changes.
- Do not add tests that merely duplicate low-impact styling declarations. Test meaningful behavior and regressions.
- Never commit credentials, tokens, local authentication state, migration backups or unrelated files. Respect existing user changes.
- When deploying is authorized, verify the actual live page and relevant behavior. Report what changed, the checks performed and any checks that could not be completed; do not claim unperformed browser or accessibility validation.
