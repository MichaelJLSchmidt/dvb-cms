// @ts-check
import { beats } from '../lib/beats.js'
import { html, reveal } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'

/** Questions beside a sticky headline. Native <details>, so it works without JavaScript. */
export class DvFaq extends DvElement {
  static tag = 'dv-faq'

  /** @param {{ eyebrow?: string, heading?: string, items?: { question: string, answer: string }[] }} props */
  static render({ eyebrow, heading, items = [] }) {
    return html`<div class="wrap">
      <header${reveal()}>
        ${eyebrow && html`<p class="label">${eyebrow}</p>`}
        ${heading && html`<h2>${beats(heading)}</h2>`}
      </header>
      <div class="list">
        ${items.map(
          (item, i) => html`<details${reveal(i * 60)}>
            <summary>${item.question}<i aria-hidden="true"></i></summary>
            <p>${item.answer}</p>
          </details>`,
        )}
      </div>
    </div>`
  }
}

define(DvFaq)
