// @ts-check
import { renderElement } from '../components/dv-element.js'
import { DvGlow } from '../components/dv-glow.js'
import { html } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { roll } from '../lib/roll.js'
import { href } from '../lib/url.js'
import { document } from './document.js'

/** 404 page (GitHub Pages serves /404.html for unknown paths). @param {import('./document.js').PageContext} ctx */
export const notFoundPage = (ctx) => {
  const s = t(ctx.locale)
  return document(ctx, {
    seo: { title: s.notFound, path: '/404', alternates: { de: '/de', fr: '/fr' } },
    body: html`<section class="not-found">
      ${renderElement(DvGlow, {}, ctx)}
      <div class="in">
        <p class="label">404</p>
        <h1>${s.notFound}</h1>
        <a class="btn" href="${href(`/${ctx.locale}`)}"
          >${roll(s.home)} <span class="ar" aria-hidden="true">→</span></a
        >
      </div>
    </section>`,
  })
}
