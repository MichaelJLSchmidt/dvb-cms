// @ts-check
import { beats } from '../lib/beats.js'
import { html } from '../lib/html.js'
import { prefersReducedMotion } from '../lib/motion.js'
import { cells, drift } from './cells.js'
import { DvElement, define, renderElement } from './dv-element.js'
import { DvGlow } from './dv-glow.js'
import { button } from './parts.js'

/**
 * Page opening. Variants (values as stored in the CMS):
 * - dawn  «Bernstein»: a card full of living amber light, split into facets by drifting seams,
 *         with small mono tags in the facets (default)
 * - night the same card in the dark; the page starts in the dark zone
 * - paper quiet, no card (sub pages)
 * The headline rises word by word, first beat muted; the card eases back as the page scrolls.
 */
export class DvHero extends DvElement {
  static tag = 'dv-hero'

  /** @param {Record<string, any>} props */
  static host({ anchor, variant = 'dawn' }) {
    return { id: anchor, variant, 'data-zone': variant === 'night' ? 'dark' : null }
  }

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ eyebrow, heading, lead, primary, secondary, tags, variant = 'dawn' }, ctx) {
    const text = html` <div class="in">
      <div class="top">
        ${eyebrow && html`<p class="label">${eyebrow}</p>`}
        <h1>${beats(heading, { rise: true })}</h1>
      </div>
      <div class="foot">
        ${lead && html`<p class="lead">${lead}</p>`}
        ${(primary?.label || secondary?.label) && html`<div class="actions">${button(primary)}${button(secondary, 'line')}</div>`}
      </div>
    </div>`
    if (variant === 'paper') return text
    return html`<div class="card">
      ${renderElement(DvGlow, { tone: variant === 'night' ? 'dark' : 'light', shape: 'field' }, ctx)}
      ${cells(tagList(tags))} ${text}
    </div>`
  }

  /** @type {(() => void) | null} */
  #stop = null

  connected() {
    const svg = this.querySelector('svg.cells')
    if (svg instanceof SVGSVGElement && !prefersReducedMotion()) this.#stop = drift(svg)
  }

  disconnected() {
    this.#stop?.()
    this.#stop = null
  }
}

/**
 * Tags as stored in the CMS (text field with many values) or as a comma separated string.
 * @param {unknown} tags @returns {string[]}
 */
const tagList = (tags) =>
  (Array.isArray(tags) ? tags : String(tags ?? '').split(',')).map((t) => String(t).trim()).filter(Boolean)

define(DvHero)
