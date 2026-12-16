// @ts-check
/**
 * Static build for GitHub Pages, no framework:
 * 1. bundles and minifies the browser code (src/main.js) and the stylesheet with esbuild,
 * 2. prerenders every page and job to HTML with the same element render functions,
 * 3. writes 404.html, sitemap.xml, the Web Components demo and the static files.
 *
 * BASE_PATH: path the site is served from (GitHub Pages: /dvb-cms/). Default /.
 */
import { build } from 'esbuild'
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Content } from '../src/lib/content.js'
import { LOCALES } from '../src/lib/i18n.js'
import { href, setBase } from '../src/lib/url.js'
import { cmsPage } from '../src/pages/cms-page.js'
import { document } from '../src/pages/document.js'
import { renderBlocks } from '../src/components/blocks.js'
import { jobPage } from '../src/pages/job-page.js'
import { postPage } from '../src/pages/post-page.js'
import { notFoundPage } from '../src/pages/not-found.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}/dist`
setBase(process.env['BASE_PATH'] ?? '/')

/** Bundles JS and CSS; returns the hashed file names relative to dist. */
const bundle = async () => {
  const { metafile } = await build({
    absWorkingDir: root,
    entryPoints: ['src/main.js', 'src/styles/index.css'],
    outdir: 'dist/assets',
    entryNames: '[name]-[hash]',
    assetNames: 'fonts/[name]-[hash]',
    loader: { '.woff2': 'file', '.woff': 'file' },
    bundle: true,
    minify: true,
    format: 'esm',
    target: ['es2022', 'chrome111', 'firefox128', 'safari16.4'],
    metafile: true,
    logLevel: 'warning',
  })
  const outputs = Object.keys(metafile.outputs).map((file) => file.replace(/^dist\//, ''))
  const find = (/** @type {RegExp} */ pattern) => outputs.find((file) => pattern.test(file)) ?? ''
  return {
    js: find(/^assets\/main-.*\.js$/),
    css: find(/^assets\/index-.*\.css$/),
    // the Latin cuts used above the fold
    fonts: outputs.filter((f) => /(hanken-grotesk|jetbrains-mono)-latin-wght-normal-.*\.woff2$/.test(f)),
  }
}

/** @param {string} path site path like /de/kontakt @param {string | import('../src/lib/html.js').SafeHtml} html */
const write = async (path, html) => {
  const file = `${dist}${path === '/' ? '' : path}${path.endsWith('.html') || path.endsWith('.xml') ? '' : '/index.html'}`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, String(html))
}

const started = performance.now()
await rm(dist, { recursive: true, force: true })
const assets = await bundle()
const content = new Content(JSON.parse(await readFile(`${root}/src/content/content.json`, 'utf8')))

/** @type {string[]} */
const urls = []
for (const locale of LOCALES) {
  const ctx = { locale, content, assets }
  for (const page of content.locale(locale).pages) {
    const path = content.pageUrl(locale, page)
    await write(path, cmsPage(ctx, page))
    urls.push(path)
  }
  for (const post of content.posts(locale)) {
    const path = content.postUrl(locale, post)
    await write(path, postPage(ctx, post))
    urls.push(path)
  }
  for (const job of content.locale(locale).jobs) {
    const path = content.jobUrl(locale, job)
    await write(path, jobPage(ctx, job))
    urls.push(path)
  }
}
// block previews for the CMS (scripts/block-previews.mjs), never part of the published site
if (process.env['PREVIEWS']) {
  const { blockSamples } = await import('./block-samples.js')
  const ctx = { locale: /** @type {const} */ ('de'), content, assets }
  for (const [slug, { block, zone }] of Object.entries(blockSamples(content))) {
    const body = renderBlocks([/** @type {any} */ ({ id: slug, ...block })], ctx)
    await write(`/_blocks/${slug}`, document(ctx, { seo: { title: slug, path: `/_blocks/${slug}`, alternates: {} }, body, zone }))
  }
}
await write('/404.html', notFoundPage({ locale: 'de', content, assets }))
await write(
  '/',
  `<!doctype html><meta charset="utf-8"><title>DV Bern</title><meta http-equiv="refresh" content="0; url=${href('/de')}"><link rel="canonical" href="${content.siteUrl}/de"><a href="${href('/de')}">DV Bern</a>`,
)
await write(
  '/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${content.siteUrl}${u}</loc></url>`).join('')}</urlset>\n`,
)
const demo = await readFile(`${root}/src/pages/elements-demo.html`, 'utf8')
await write(
  '/elements',
  demo
    .replaceAll('{{base}}', href('/'))
    .replaceAll('{{css}}', href(`/${assets.css}`))
    .replaceAll('{{js}}', href(`/${assets.js}`)),
)
await cp(`${root}/public`, dist, { recursive: true })
await writeFile(`${dist}/.nojekyll`, '')

console.log(
  `Built ${urls.length} pages in ${Math.round(performance.now() - started)} ms → dist/ (${assets.js}, ${assets.css})`,
)
