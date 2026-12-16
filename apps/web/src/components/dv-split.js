// @ts-check
import { attrs, html, raw, reveal } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'
import { button, sectionTitle } from './parts.js'

/** Text beside a picture; the picture can sit left or right (`image-side`). */
export class DvSplit extends DvElement {
  static tag = 'dv-split'

  /** @param {Record<string, any>} props */
  static host({ anchor, imageSide }) {
    return { id: anchor, 'image-side': imageSide === 'left' ? 'left' : null }
  }

  /** @param {Record<string, any>} props */
  static render({ eyebrow, heading, bodyHtml, image, link }) {
    return html`<div class="wrap">
      <div class="copy" ${reveal()}>
        ${sectionTitle({ eyebrow, heading })}
        ${bodyHtml && html`<div class="prose">${raw(bodyHtml)}</div>`} ${button(link, 'line')}
      </div>
      ${image &&
      html`<figure ${reveal(150)}>
        <img${attrs({ src: image.wide, alt: image.alt, width: image.width, height: image.height, loading: 'lazy', decoding: 'async' })} />
      </figure>`}
    </div>`
  }
}

define(DvSplit)
