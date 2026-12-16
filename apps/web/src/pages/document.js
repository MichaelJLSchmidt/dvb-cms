// @ts-check
import { renderElement } from '../components/dv-element.js'
import { DvSiteFooter } from '../components/dv-site-footer.js'
import { DvSiteHeader } from '../components/dv-site-header.js'
import { attrs, html, raw } from '../lib/html.js'
import { href } from '../lib/url.js'

/**
 * @typedef {{ css: string, js: string, fonts: string[] }} Assets
 * @typedef {{ title: string, description?: string | null, path: string, image?: string | null,
 *   alternates: Record<string, string>, jsonLd?: object }} Seo
 * @typedef {{ locale: import('../lib/types.js').Locale, content: import('../lib/content.js').Content, assets: Assets }} PageContext
 */

/**
 * Runs in the head, before the first paint (inlined as source, so it must stand alone).
 * - `js`: motion may hide content until it reveals it (styles/base.css).
 * - `vt`: not the first page of the visit, so the page arrives calmly with the cross-fade
 *   between pages instead of replaying the full entrance (styles/transitions.css).
 * - When both pages open with a hero card and the visitor is at the top, the card is the same
 *   element in the page change: it stays in place while its content cross-fades, so the
 *   amber light never dips to paper. On «back» (restored scroll) it is left out.
 * - The light itself starts from a picture of where the previous page's light was.
 */
const boot = () => {
  const root = globalThis.document.documentElement
  root.classList.add('js')
  try {
    if (sessionStorage.getItem('dv')) root.classList.add('vt')
    else sessionStorage.setItem('dv', '1')
  } catch {}
  /** @param {boolean} keep */
  const name = (keep) => {
    const card = /** @type {HTMLElement | null} */ (globalThis.document.querySelector('dv-hero .card'))
    if (card) card.style.viewTransitionName = keep && scrollY < 80 ? 'hero-card' : ''
  }
  /** @param {any} e */
  const kind = (e) => e.activation?.navigationType ?? /** @type {any} */ (globalThis).navigation?.activation?.navigationType
  // the light starts from the picture the previous page kept (components/dv-glow.js)
  const light = () => {
    for (const glow of globalThis.document.querySelectorAll('dv-glow')) {
      const key = `dv-glow-${glow.getAttribute('tone') === 'dark' ? 'd' : 'l'}${glow.getAttribute('shape') === 'field' ? 'f' : 'r'}`
      const picture = sessionStorage.getItem(key)
      if (picture) Object.assign(/** @type {HTMLElement} */ (glow).style, { backgroundImage: `url(${picture})`, backgroundSize: '100% 100%' })
    }
  }
  addEventListener('pageswap', (e) => name(kind(e) !== 'traverse'))
  addEventListener('pagereveal', () => {
    name(kind({}) !== 'traverse')
    try {
      if (root.classList.contains('vt')) light()
    } catch {}
  })
}
const SCRIPT = `(${boot})()`

/**
 * The HTML document around a page: SEO head, header, main, footer.
 * @param {PageContext} ctx
 * @param {{ seo: Seo, body: import('../lib/html.js').SafeHtml, zone?: 'light' | 'dark' }} page
 */
export const document = ({ locale, content, assets }, { seo, body, zone = 'light' }) => {
  const title = seo.title.includes('DV Bern') ? seo.title : `${seo.title} – DV Bern`
  const url = content.siteUrl + seo.path
  const meta = {
    description: seo.description,
    'og:title': title,
    'og:description': seo.description,
    'og:url': url,
    'og:image': seo.image,
    'og:type': 'website',
    'og:locale': locale === 'de' ? 'de_CH' : 'fr_CH',
    'twitter:card': seo.image ? 'summary_large_image' : 'summary',
  }
  const other = locale === 'de' ? 'fr' : 'de'
  const ctx = { locale, content }
  return html`<!doctype html>
    <html lang="${locale}" data-base="${href('/')}" data-zone="${zone}">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${title}</title>
        ${Object.entries(meta).map(([name, value]) => value && html`<meta${attrs({ [name.startsWith('og:') ? 'property' : 'name']: name, content: value })} />`)}
        <link rel="canonical" href="${url}" />
        ${Object.entries(seo.alternates).map(([l, path]) => html`<link rel="alternate" hreflang="${l}" href="${content.siteUrl + path}" />`)}
        <meta name="theme-color" content="#f7f5f0" />
        <link rel="icon" type="image/svg+xml" href="${href('/favicon.svg')}" />
        ${assets.fonts.map((font) => html`<link rel="preload" href="${href(`/${font}`)}" as="font" type="font/woff2" crossorigin />`)}
        <link rel="stylesheet" href="${href(`/${assets.css}`)}" />
        <link rel="expect" href="#main" blocking="render" />
        <script>
          ${raw(SCRIPT)}
        </script>
        <script type="module" src="${href(`/${assets.js}`)}"></script>
        ${
          seo.jsonLd &&
          html`<script type="application/ld+json">
            ${raw(JSON.stringify(seo.jsonLd).replaceAll('<', '\\u003c'))}
          </script>`
        }
      </head>
      <body>
        ${renderElement(DvSiteHeader, { alternate: seo.alternates[other], current: seo.path }, ctx)}
        <main id="main">${body}</main>
        ${renderElement(DvSiteFooter, {}, ctx)}
      </body>
    </html> `
}
