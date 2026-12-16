// @ts-check
import { attrs, html, reveal } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'

/** One statement, set large, with who said it. */
export class DvQuote extends DvElement {
  static tag = 'dv-quote'

  /** @param {Record<string, any>} props */
  static render({ quote, author, role, image }) {
    if (!quote) return ''
    return html`<figure class="wrap" ${reveal()}>
      <blockquote><p>${quote}</p></blockquote>
      ${(author || role) &&
      html`<figcaption>
        ${image && html`<img${attrs({ src: image.url, alt: '', width: 56, height: 56, loading: 'lazy', decoding: 'async' })} />`}
        <span>${author && html`<b>${author}</b>`} ${role && html`<span>${role}</span>`}</span>
      </figcaption>`}
    </figure>`
  }
}

define(DvQuote)
