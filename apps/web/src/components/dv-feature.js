// @ts-check
import { beats } from '../lib/beats.js'
import { html, reveal } from '../lib/html.js'
import { DvElement, define, renderElement } from './dv-element.js'
import { DvLineArt } from './dv-line-art.js'
import { button } from './parts.js'

/**
 * One idea, told big: text on one side, a line drawing on a fine grid on the other.
 * `tone="dark"` makes it a dark section: the page turns dark while it is in view.
 */
export class DvFeature extends DvElement {
  static tag = 'dv-feature'

  /** @param {Record<string, any>} props */
  static host({ anchor, tone, flip }) {
    return { id: anchor, 'data-zone': tone === 'dark' ? 'dark' : null, flip: !!flip }
  }

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ eyebrow, heading, text, link, art }, ctx) {
    return html`<div class="wrap">
      <div class="copy"${reveal()}>
        ${eyebrow && html`<p class="label">${eyebrow}</p>`}
        <h2>${beats(heading)}</h2>
        ${text && html`<p class="lead">${text}</p>`}
        ${button(link, 'line')}
      </div>
      <div class="stage"${reveal(150)}>${renderElement(DvLineArt, { kind: art || 'wave' }, ctx)}</div>
    </div>`
  }
}

define(DvFeature)
