// @ts-check
import { html } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { roll } from '../lib/roll.js'
import { href } from '../lib/url.js'
import { DvElement, define } from './dv-element.js'
import { logo } from './dv-logo.js'

/**
 * Floats over the page; gets a frosted background once the page scrolls. On small screens
 * the navigation folds into a menu. Pages marked «als Button hervorheben» in the CMS (e.g. Support)
 * stand beside the menu as buttons and stay visible on phones. Prerendered only (needs the content).
 */
export class DvSiteHeader extends DvElement {
  static tag = 'dv-site-header'

  /** @param {{ alternate?: string, current?: string }} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ alternate = '/', current = '' }, { locale, content }) {
    const s = t(locale)
    const other = locale === 'de' ? 'fr' : 'de'
    const pages = content?.nav(locale) ?? []
    /** @param {import('../lib/types.js').Page} p */
    const url = (p) => content?.pageUrl(locale, p) ?? ''
    /** @param {string} u */
    const currentAttr = (u) =>
      current === u || current.startsWith(`${u}/`) ? html` aria-current="page"` : ''
    return html`<a class="skip btn" href="#main">${s.skip}</a>
      <div class="bar">
        <a class="home" href="${href(`/${locale}`)}">${logo('DV Bern – Startseite')}</a>
        <nav id="nav" aria-label="${s.mainNav}">
          ${pages
            .filter((p) => !p.navHighlight)
            .map(
              (p) => html`<a class="nl" href="${href(url(p))}" ${currentAttr(url(p))}>${roll(p.title)}</a>`,
            )}
          <a class="lang" href="${href(alternate)}" hreflang="${other}" lang="${other}"
            >${other.toUpperCase()}<span class="visually-hidden"> – ${s.switchTo}</span></a
          >
        </nav>
        ${pages
          .filter((p) => p.navHighlight)
          .map(
            (p) => html`<a class="btn" href="${href(url(p))}" ${currentAttr(url(p))}>${roll(p.title)}</a>`,
          )}
        <button class="burger" type="button" aria-expanded="false" aria-controls="nav">
          <span class="visually-hidden">${s.menu}</span><i></i><i></i>
        </button>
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
