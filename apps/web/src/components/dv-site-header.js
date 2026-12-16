// @ts-check
import { html } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { roll } from '../lib/roll.js'
import { href } from '../lib/url.js'
import { DvElement, define } from './dv-element.js'
import { logo } from './dv-logo.js'

/**
 * Floats over the page; gets a frosted background once the page scrolls. On small screens
 * the navigation folds into a menu. Prerendered only (needs the content).
 */
export class DvSiteHeader extends DvElement {
  static tag = 'dv-site-header'

  /** @param {{ alternate?: string, current?: string }} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ alternate = '/', current = '' }, { locale, content }) {
    const s = t(locale)
    const other = locale === 'de' ? 'fr' : 'de'
    const contactPage = content?.nav(locale).find((p) => /kontakt|contact/.test(p.path))
    const nav = content?.nav(locale).filter((p) => p !== contactPage) ?? []
    return html`<a class="skip btn" href="#main">${s.skip}</a>
      <div class="bar">
        <a class="home" href="${href(`/${locale}`)}">${logo('DV Bern – Startseite')}</a>
        <button class="burger" type="button" aria-expanded="false" aria-controls="nav">
          <span class="visually-hidden">${s.menu}</span><i></i><i></i>
        </button>
        <nav id="nav" aria-label="${s.mainNav}">
          ${nav.map((p) => {
            const url = content?.pageUrl(locale, p) ?? ''
            const active = current === url || current.startsWith(`${url}/`)
            return html`<a class="nl" href="${href(url)}" ${active ? html` aria-current="page"` : ''}
              >${roll(p.title)}</a
            >`
          })}
          <a class="lang" href="${href(alternate)}" hreflang="${other}" lang="${other}"
            >${other.toUpperCase()}<span class="visually-hidden"> – ${s.switchTo}</span></a
          >
          ${contactPage && html`<a class="btn" href="${href(content?.pageUrl(locale, contactPage))}">${roll(contactPage.title)}</a>`}
        </nav>
      </div>`
  }

  /** @type {AbortController | undefined} */
  #listeners

  /** @param {boolean} open */
  #toggle(open) {
    this.toggleAttribute('open', open)
    this.querySelector('.burger')?.setAttribute('aria-expanded', String(open))
  }

  connected() {
    this.#listeners = new AbortController()
    const { signal } = this.#listeners
    const onScroll = () => this.toggleAttribute('scrolled', scrollY > 24)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true, signal })
    addEventListener('keydown', (e) => e.key === 'Escape' && this.#toggle(false), { signal })
    this.addEventListener(
      'click',
      (e) => {
        const target = /** @type {Element} */ (e.target)
        if (target.closest('.burger')) this.#toggle(!this.hasAttribute('open'))
        else if (target.closest('nav a')) this.#toggle(false)
      },
      { signal },
    )
  }

  disconnected() {
    this.#listeners?.abort()
  }
}

define(DvSiteHeader)
