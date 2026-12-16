// @ts-check
import { beats } from '../lib/beats.js'
import { html } from '../lib/html.js'
import { DvElement, define, renderElement } from './dv-element.js'
import { DvGlow } from './dv-glow.js'
import { button } from './parts.js'

/**
 * Page opening. Variants (values as stored in the CMS):
 * - dawn  «Bernstein»: warm paper with the living amber glow rising from below (default)
 * - night dark page with the glow; the page starts in the dark zone
 * - paper quiet, no glow (sub pages)
 * The headline rises word by word, first beat muted.
 */
export class DvHero extends DvElement {
  static tag = 'dv-hero'

  /** @param {Record<string, any>} props */
  static host({ anchor, variant = 'dawn' }) {
    return { id: anchor, variant, 'data-zone': variant === 'night' ? 'dark' : null }
  }

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ eyebrow, heading, lead, primary, secondary, variant = 'dawn' }, ctx) {
    return html`
      ${variant !== 'paper' && renderElement(DvGlow, { tone: variant === 'night' ? 'dark' : 'light' }, ctx)}
      <div class="in">
        ${eyebrow && html`<p class="label">${eyebrow}</p>`}
        <h1>${beats(heading, { rise: true })}</h1>
        ${lead && html`<p class="lead">${lead}</p>`}
        ${(primary?.label || secondary?.label) && html`<div class="actions">${button(primary)}${button(secondary, 'line')}</div>`}
      </div>`
  }
}

define(DvHero)
