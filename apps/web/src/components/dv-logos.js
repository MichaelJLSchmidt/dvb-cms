// @ts-check
import { attrs, html } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'

/**
 * Customer row. Uploaded logos are shown in one tone; customers without a logo are set as a
 * quiet wordmark. With more than five entries the row drifts slowly (paused on hover).
 */
export class DvLogos extends DvElement {
  static tag = 'dv-logos'

  /** @param {Record<string, any>} props */
  static host({ anchor, items = [] }) {
    return { id: anchor, drift: items.length > 5 }
  }

  /** @param {Record<string, any>} props */
  static render({ heading, items = [] }) {
    /** @param {boolean} hidden */
    const row = (hidden) =>
      html`<ul${attrs({ 'aria-hidden': hidden ? 'true' : null })}>
        ${items.map(
          (/** @type {{ name: string, logo?: import('../lib/types.js').Image | null }} */ item) =>
            html`<li>
              ${item.logo ? html`<img${attrs({ src: item.logo.url, alt: hidden ? '' : item.name, loading: 'lazy' })} />` : item.name}
            </li>`,
        )}
      </ul>`
    return html`<div class="wrap" data-reveal>
      ${heading && html`<p class="label">${heading}</p>`}
      <div class="track">${row(false)}${items.length > 5 && row(true)}</div>
    </div>`
  }
}

define(DvLogos)
