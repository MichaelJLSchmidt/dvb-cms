// @ts-check
import { attrs, html, reveal } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { DvElement, define } from './dv-element.js'
import { sectionTitle } from './parts.js'

/**
 * Pictures as a band to swipe through (`display="slider"`, with arrow buttons) or as a grid.
 * The band is a native scroll-snap row: touch, trackpad and keyboard work without JavaScript.
 */
export class DvGallery extends DvElement {
  static tag = 'dv-gallery'

  /** @param {Record<string, any>} props */
  static host({ anchor, display }) {
    return { id: anchor, display: display === 'grid' ? 'grid' : 'slider' }
  }

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ heading, display, items = [] }, { locale }) {
    const s = t(locale)
    const slider = display !== 'grid'
    return html`<div class="wrap">
      ${(heading || slider) &&
      html`<div class="head">
        <div>${sectionTitle({ heading })}</div>
        ${slider &&
        html`<div class="arrows">
          <button type="button" class="arrow" data-dir="-1" aria-label="${s.prev}">←</button>
          <button type="button" class="arrow" data-dir="1" aria-label="${s.next}">→</button>
        </div>`}
      </div>`}
      <ul class="track"${attrs({ tabindex: slider ? '0' : null })}>
        ${items.map(
          (/** @type {any} */ item, /** @type {number} */ i) =>
            item.image &&
            html`<li${reveal(Math.min(i, 4) * 90)}>
              <figure>
                <img${attrs({ src: item.image.url, alt: item.image.alt, width: item.image.width, height: item.image.height, loading: 'lazy', decoding: 'async' })} />
                ${item.caption && html`<figcaption>${item.caption}</figcaption>`}
              </figure>
            </li>`,
        )}
      </ul>
    </div>`
  }

  connected() {
    const track = this.querySelector('.track')
    if (!track) return
    this.addEventListener('click', (event) => {
      const arrow = /** @type {HTMLElement} */ (event.target).closest('.arrow')
      if (!(arrow instanceof HTMLElement)) return
      const step = (track.firstElementChild?.getBoundingClientRect().width ?? 300) + 16
      track.scrollBy({ left: Number(arrow.dataset['dir']) * step, behavior: 'smooth' })
    })
  }
}

define(DvGallery)
