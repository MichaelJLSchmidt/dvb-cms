// @ts-check
import { html } from './html.js'

/**
 * Link text whose letters roll up one after another on hover (CSS `.roll` in styles/base.css).
 * Screen readers get the plain text; the per-letter spans are hidden from them.
 * @param {string} text
 */
export const roll = (text) =>
  html`<span class="roll" aria-hidden="true"
      >${[...text].map((c, i) => html`<span style="--c:${i}">${c}</span>`)}</span
    ><span class="visually-hidden">${text}</span>`
