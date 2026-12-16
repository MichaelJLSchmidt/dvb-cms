// @ts-check
import { beats } from '../lib/beats.js'
import { html, reveal } from '../lib/html.js'
import { DvElement, define, renderElement } from './dv-element.js'
import { DvGlow } from './dv-glow.js'
import { button } from './parts.js'

/** Closing call to action over the amber glow, centred, with up to two buttons. */
export class DvCta extends DvElement {
  static tag = 'dv-cta'

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ eyebrow, heading, text, link, secondary }, ctx) {
    return html`${renderElement(DvGlow, {}, ctx)}
      <div class="in" ${reveal()}>
        ${eyebrow && html`<p class="label">${eyebrow}</p>`}
        <h2>${beats(heading)}</h2>
        ${text && html`<p class="lead">${text}</p>`}
        ${(link?.label || secondary?.label) && html`<div class="actions">${button(link)}${button(secondary, 'line')}</div>`}
      </div>`
  }
}

define(DvCta)
