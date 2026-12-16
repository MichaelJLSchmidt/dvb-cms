# DV Bern site (native Web Components)

The public site, without a framework: every CMS block is a native Custom Element (`dv-hero`, `dv-feature`, …), prerendered to static HTML at build time and enhanced in the browser. Content comes from the Payload CMS (`apps/cms`). Art direction: [`docs/art-direction/README.md`](../../docs/art-direction/README.md).

```bash
npm ci
CMS_URL=http://localhost:3000 npm run content   # optional: refresh src/content/content.json from the CMS
npm run dev                                      # http://localhost:4200/de, rebuilds on change
npm run build                                    # dist/ (BASE_PATH=/dvb-cms/ for GitHub Pages)
npm run check                                    # type check (JSDoc + TypeScript, no compile step)
```

## How it works

```
src/content/content.json ──► build/build.js ──► dist/<locale>/<path>/index.html   (prerendered HTML)
                                  │
src/main.js + styles/index.css ──► esbuild ──► dist/assets/main-[hash].js, index-[hash].css
```

- **One render function per element.** `static render(props, ctx)` in `src/components/dv-*.js` returns the markup. The build calls it in Node to prerender every page; the same function lets an element render itself when used on its own (see `/elements/`).
- **Light DOM.** Elements render into their own children, so the global CSS applies and the HTML is indexable. In the browser an element finds its prerendered markup and only adds behaviour in `connected()` (filters, count-up, menu, WebGL glow, clock).
- **Templating** is `lib/html.js`: a tagged template that escapes by default; trusted CMS rich text goes through `raw()`.
- **Motion** (`lib/motion.js`): `[data-reveal]` fades in on scroll; `[data-zone="dark"]` sections turn the whole page dark while they are in view (theme colours are registered custom properties, so the change animates). Everything is visible without JavaScript and respects reduced motion.
- **Links** from the CMS are written from the site root (`/de/kontakt`); `lib/url.js` adds the base path.
- Plain JavaScript with JSDoc types (`npm run check`), no transpiler. Runtime dependency: only Lenis (smooth wheel scrolling, MIT). Build: esbuild. Fonts: Fontsource (self-hosted).

## Files

| Path | What |
|---|---|
| `src/components/dv-element.js` | Base class: prerender/standalone rendering, `data` property, lifecycle hooks. |
| `src/components/dv-*.js` + `.css` | One element per block, plus header, footer, glow, line drawings, clock. |
| `src/components/blocks.js` | Payload block slug → element. |
| `src/pages/` | Document shell with SEO (`document.js`), CMS page, job page (Google for Jobs JSON-LD), 404, Web Components demo. |
| `src/lib/` | Templating, content queries, i18n, URLs, two-beat headlines, motion. |
| `src/styles/` | Tokens (`tokens.css`) and base styles. |
| `build/` | `build.js` (bundle + prerender), `serve.js` (local preview). |

## Adding a block

1. Payload: add the block in `apps/cms/src/blocks/index.ts`, then `npx payload migrate:create <name>`.
2. Site: `src/components/dv-<name>.js` (+ `.css`), extend `DvElement`, implement `static render`, `define()` it; add it to `blocks.js` and the CSS to `styles/index.css`.
3. Picker preview: add sample props to `build/block-samples.js`, then `npm run previews` (writes `apps/cms/public/blocks/<slug>.jpg`).
