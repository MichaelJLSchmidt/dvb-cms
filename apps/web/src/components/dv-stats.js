// @ts-check
import { html, reveal } from '../lib/html.js'
import { prefersReducedMotion } from '../lib/motion.js'
import { DvElement, define } from './dv-element.js'
import { sectionHead } from './parts.js'

/** Splits «200+» into prefix, number and suffix; values like «ISO 27001» are not counted. */
const COUNTABLE = /^([^\p{L}\d]*)(\d{1,4})(\D*)$/u

/** @param {HTMLElement} el @param {RegExpExecArray} match */
const countUp = (el, [, before, digits, after]) => {
  const target = Number(digits)
  const start = performance.now()
  const tick = (/** @type {number} */ now) => {
    const progress = Math.min((now - start) / 1400, 1)
    el.textContent = `${before}${Math.round(target * (1 - (1 - progress) ** 4))}${after}`
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

/** Proof in numbers: a strip of up to four figures between hairlines; numbers count up once. */
export class DvStats extends DvElement {
  static tag = 'dv-stats'

  /** @param {{ eyebrow?: string, heading?: string, items?: { value: string, label: string }[] }} props */
  static render({ eyebrow, heading, items = [] }) {
    return html`<div class="wrap">
      ${sectionHead({ eyebrow, heading })}
      <dl>
        ${items.map(
          (item, i) =>
            html`<div${reveal(i * 90)}><dt>${item.label}</dt><dd${/\p{L}/u.test(item.value) ? html` class="word"` : ''}>${item.value}</dd></div>`,
        )}
      </dl>
    </div>`
  }

  /** @type {IntersectionObserver | undefined} */
  #observer

  connected() {
    if (prefersReducedMotion()) return
    this.#observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        this.#observer?.unobserve(entry.target)
        const el = /** @type {HTMLElement} */ (entry.target)
        const match = COUNTABLE.exec(el.textContent?.trim() ?? '')
        if (match) countUp(el, match)
      }
    })
    for (const dd of this.querySelectorAll('dd')) this.#observer.observe(dd)
  }

  disconnected() {
    this.#observer?.disconnect()
  }
}

define(DvStats)
