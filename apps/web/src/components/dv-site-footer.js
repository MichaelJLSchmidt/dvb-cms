// @ts-check
import { attrs, html } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { roll } from '../lib/roll.js'
import { href, link } from '../lib/url.js'
import { DvClock } from './dv-clock.js'
import { DvElement, define, renderElement } from './dv-element.js'
import { logo } from './dv-logo.js'

/** Always dark. Claim, contact, navigation and the live Bern clock. Prerendered only (needs the content). */
export class DvSiteFooter extends DvElement {
  static tag = 'dv-site-footer'

  /** @param {Record<string, any>} _props @param {import('./dv-element.js').RenderContext} ctx */
  static render(_props, ctx) {
    const { locale, content } = ctx
    if (!content) return ''
    const s = t(locale)
    const { site } = content.locale(locale)
    const { address, phone, email } = site.contact
    return html`<div class="wrap">
      <div class="top">
        ${site.claim && html`<p class="claim">${site.claim}</p>`}
        ${renderElement(DvClock, { label: s.localTime }, ctx)}
      </div>
      <div class="cols">
        <div>
          <a class="home" href="${href(`/${locale}`)}">${logo('DV Bern')}</a>
          ${address && html`<address>${address}</address>`}
        </div>
        <p>
          ${phone && html`<a class="ln" href="tel:${phone.replaceAll(' ', '')}">${phone}</a><br />`}
          ${email && html`<a class="ln" href="mailto:${email}">${email}</a>`}
        </p>
        <nav class="main" aria-label="${s.footerNav}">
          ${content.nav(locale).map((p) => html`<a class="nl" href="${href(content.pageUrl(locale, p))}">${roll(p.title)}</a>`)}
          ${site.social.map((x) => html`<a class="nl" ${attrs(link(x.href))}>${roll(x.label)}</a>`)}
        </nav>
        <ul class="seals">
          <li>ISO 27001</li>
          <li>Great Place to Work®</li>
        </ul>
      </div>
      <div class="bottom">
        <nav class="legal" aria-label="${s.legal}">
          ${content.footer(locale).map((p) => html`<a href="${href(content.pageUrl(locale, p))}">${p.title}</a>`)}
        </nav>
        <p class="note">${s.testNote}</p>
      </div>
    </div>`
  }
}

define(DvSiteFooter)
