// @ts-check
import { attrs, html, reveal } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'

/** One wide image with an optional caption. */
export class DvMedia extends DvElement {
  static tag = 'dv-media'

  /** @param {Record<string, any>} props */
  static render({ image, caption }) {
    if (!image) return ''
    return html`<figure class="wrap" ${reveal()}>
      <img${attrs({ src: image.wide, alt: image.alt, width: image.width, height: image.height, loading: 'lazy', decoding: 'async' })} />
      ${caption && html`<figcaption>${caption}</figcaption>`}
    </figure>`
  }
}

define(DvMedia)
