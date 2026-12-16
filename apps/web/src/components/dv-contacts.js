// @ts-check
import { html, reveal } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { DvElement, define } from './dv-element.js'
import { button, sectionHead } from './parts.js'

/**
 * Teams to contact (the support page): each with hours, phone, e-mail and up to three buttons.
 * With JavaScript and more than one team, a row of tabs shows one team at a time; the URL
 * hash (e.g. /de/support#kibon) opens a team directly. Without JavaScript all teams are listed.
 */

/**
 * @typedef {{ name: string, anchor?: string | null, text?: string | null, hours?: string | null,
 *   phone?: string | null, email?: string | null, note?: string | null,
 *   links?: { label?: string | null, href?: string | null }[] | null }} Desk
 */

/** @param {string} phone */
const tel = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`

/** Anchor of a team: the one set in the CMS, or made from its name. @param {Desk} desk */
const anchorOf = (desk) =>
  desk.anchor ||
  desk.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export class DvContacts extends DvElement {
  static tag = 'dv-contacts'

  /** @param {{ anchor?: string, eyebrow?: string, heading?: string, lead?: string, items?: Desk[] }} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ eyebrow, heading, lead, items = [] }, { locale }) {
    const s = t(locale)
    return html` ${sectionHead({ eyebrow, heading, lead })}
      ${
        items.length > 1 &&
        html`<div class="chips" role="tablist" aria-label="${s.chooseTeam}">
          ${items.map(
            (d, i) =>
              html`<button
                type="button"
                role="tab"
                id="tab-${anchorOf(d)}"
                aria-controls="${anchorOf(d)}"
                aria-selected="${i === 0}"
              >
                ${d.name}
              </button>`,
          )}
        </div>`
      }
      <div class="desks">
        ${items.map(
          (d) =>
            html`<article
              class="desk"
              id="${anchorOf(d)}"
              role="tabpanel"
              aria-labelledby="tab-${anchorOf(d)}"
              ${reveal()}
            >
              <div class="about">
                <h3>${d.name}</h3>
                ${d.text && html`<p>${d.text}</p>`} ${d.note && html`<p class="note">${d.note}</p>`}
                ${!!d.links?.length && html`<div class="actions">${d.links.map((l, i) => button(l, i ? 'line' : ''))}</div>`}
              </div>
              <dl class="reach">
                ${
                  d.hours &&
                  html`<div>
                    <dt>${s.hours}</dt>
                    <dd>${d.hours}</dd>
                  </div>`
                }
                ${
                  d.phone &&
                  html`<div>
                    <dt>${s.phone}</dt>
                    <dd><a class="big" href="${tel(d.phone)}">${d.phone}</a></dd>
                  </div>`
                }
                ${
                  d.email &&
                  html`<div>
                    <dt>${s.email}</dt>
                    <dd><a class="ln" href="mailto:${d.email}">${d.email}</a></dd>
                  </div>`
                }
              </dl>
            </article>`,
        )}
      </div>`
  }

  /** @type {AbortController | undefined} */
  #listeners

  connected() {
    const tabs = /** @type {HTMLButtonElement[]} */ ([...this.querySelectorAll('[role="tab"]')])
    if (!tabs.length) return
    this.#listeners = new AbortController()
    const { signal } = this.#listeners

    /** @param {string} id @param {boolean} [focus] */
    const show = (id, focus = false) => {
      const tab = tabs.find((b) => b.getAttribute('aria-controls') === id)
      if (!tab) return false
      for (const b of tabs) {
        const selected = b === tab
        b.setAttribute('aria-selected', String(selected))
        b.tabIndex = selected ? 0 : -1
        const panel = this.querySelector(`#${CSS.escape(b.getAttribute('aria-controls') ?? '')}`)
        if (panel instanceof HTMLElement) panel.hidden = !selected
      }
      if (focus) tab.focus()
      return true
    }

    this.addEventListener(
      'click',
      (e) => {
        const tab = /** @type {Element} */ (e.target).closest('[role="tab"]')
        const id = tab?.getAttribute('aria-controls')
        if (id && show(id)) history.replaceState(null, '', `#${id}`)
      },
      { signal },
    )
    // arrow keys move between tabs (WAI-ARIA tabs pattern)
    this.addEventListener(
      'keydown',
      (e) => {
        const i = tabs.indexOf(/** @type {HTMLButtonElement} */ (e.target))
        if (i < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
        e.preventDefault()
        const next =
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? tabs.length - 1
              : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length
        show(tabs[next].getAttribute('aria-controls') ?? '', true)
      },
      { signal },
    )
    const fromHash = () => show(decodeURIComponent(location.hash.slice(1)))
    addEventListener('hashchange', fromHash, { signal })
    if (!fromHash()) show(tabs[0].getAttribute('aria-controls') ?? '')
  }

  disconnected() {
    this.#listeners?.abort()
  }
}

define(DvContacts)
