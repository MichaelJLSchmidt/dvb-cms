// @ts-check
import { attrs, html, raw, reveal } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'

/** A customer project: logo or name, a big quote, the story. */
export class DvReference extends DvElement {
  static tag = 'dv-reference'

  /** @param {Record<string, any>} props */
  static render({ customer, logo, quote, author, bodyHtml }) {
    return html`<div class="wrap">
      ${logo ? html`<img${attrs({ src: logo.url, alt: logo.alt || customer, loading: 'lazy' })}${reveal()} />` : html`<p class="label" ${reveal()}>${customer}</p>`}
      ${
        quote &&
        html`<blockquote${reveal(100)}>
        <p>«${quote}»</p>
        ${author && html`<footer>${author}</footer>`}
      </blockquote>`
      }
      ${bodyHtml && html`<div class="prose" ${reveal(200)}>${raw(bodyHtml)}</div>`}
    </div>`
  }
}

define(DvReference)
