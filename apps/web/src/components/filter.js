// @ts-check
import { html } from '../lib/html.js'

/**
 * Single-choice filter as a row of toggle buttons, shared by the job list and the team grid.
 * Prerendered; `bindFilter` hides the items whose data-branch does not match.
 * @param {string} label @param {string} allLabel @param {{ key: string, title: string }[]} options
 */
export const filterChips = (label, allLabel, options) =>
  html`<div class="chips" role="group" aria-label="${label}">
    <button type="button" data-filter="" aria-pressed="true">${allLabel}</button>
    ${options.map((o) => html`<button type="button" data-filter="${o.key}" aria-pressed="false">${o.title}</button>`)}
  </div>`

/**
 * @param {HTMLElement} root
 * @param {(visible: number) => void} [onChange]
 */
export const bindFilter = (root, onChange) => {
  const buttons = [...root.querySelectorAll('[data-filter]')]
  const items = /** @type {HTMLElement[]} */ ([...root.querySelectorAll('[data-branch]')])
  root.addEventListener('click', (event) => {
    const button = /** @type {HTMLElement} */ (event.target).closest('[data-filter]')
    if (!(button instanceof HTMLElement)) return
    const key = button.dataset['filter']
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === button))
    for (const item of items) item.hidden = !!key && item.dataset['branch'] !== key
    onChange?.(items.filter((i) => !i.hidden).length)
  })
}
