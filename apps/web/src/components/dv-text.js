// @ts-check
import { beats } from '../lib/beats.js'
import { html, raw, reveal } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'

/** Rich text from the CMS; with a headline, the two sit side by side. */
export class DvText extends DvElement {
  static tag = 'dv-text'

  /** @param {Record<string, any>} props */
  static render({ heading, bodyHtml }) {
    return html`<div class="wrap${heading ? ' split' : ''}">
      ${heading && html`<h2${reveal()}>${beats(heading)}</h2>`}
      <div class="prose" ${reveal(120)}>${raw(bodyHtml)}</div>
    </div>`
  }
}

define(DvText)
