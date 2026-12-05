# DV Bern site (Angular, static)

Angular 22, prerendered to static HTML for GitHub Pages. Content comes from the Payload CMS (`apps/cms`) at build time.

- `scripts/fetch-content.mjs` pulls published pages, jobs, team and settings from the CMS REST API into `src/content/content.json` (set `CMS_URL`; without it the committed snapshot is used).
- `src/app/blocks/` — one component per CMS block (`dv-hero`, `dv-text`, `dv-stats`, `dv-card-grid`, `dv-reference`, `dv-job-list`, `dv-job-teaser`, `dv-team-grid`, `dv-faq`, `dv-contact`, `dv-cta`, `dv-media`).
- `src/elements.ts` — the same blocks exported as framework-free Web Components (Angular Elements). Demo: `/elements/` on the site.
- Design tokens (art direction v2 «Neuer Morgen») are CSS custom properties in `src/styles.css`. Motion is CSS + IntersectionObserver, no animation library.
- Job pages carry schema.org `JobPosting` data for Google for Jobs; «Jetzt bewerben» links to Abacus.

```bash
npm ci
CMS_URL=http://localhost:3000 npm run content   # optional: refresh the snapshot
npm start                                        # http://localhost:4200/de
npm run build:pages                              # what GitHub Actions runs
```
