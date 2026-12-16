// @ts-check
import { beats } from '../lib/beats.js'
import { attrs, html } from '../lib/html.js'
import { initials } from '../lib/format.js'
import { t } from '../lib/i18n.js'
import { DvElement, define } from './dv-element.js'
import { bindFilter, filterChips } from './filter.js'

/**
 * Everyone, filterable by branch. People without a photo get an amber placeholder with their
 * initials. Prerendered only (needs the content).
 */
export class DvTeamGrid extends DvElement {
  static tag = 'dv-team-grid'

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ heading, showFilter = true }, { locale, content }) {
    if (!content) return ''
    const s = t(locale)
    const { team, branches } = content.locale(locale)
    return html`<div class="wrap">
      <div class="head">
        ${heading && html`<h2>${beats(heading)}</h2>`}
        ${showFilter && filterChips(s.filterTeam, s.all, branches)}
        <p class="count" aria-live="polite">${s.people(team.length)}</p>
      </div>
      <ul>
        ${team.map(
          (m, i) => html`<li${attrs({ 'data-branch': m.branch, style: `--i:${Math.min(i, 12)}` })}>
            <div class="ph">
              ${
                m.photo
                  ? html`<img${attrs({ src: m.photo.url, alt: m.photo.alt || m.name, loading: 'lazy', decoding: 'async' })} />`
                  : html`<span aria-hidden="true">${initials(m.name)}</span>`
              }
            </div>
            <b>${m.name}</b>
            <span class="fn">${m.function}</span>
          </li>`,
        )}
      </ul>
    </div>`
  }

  connected() {
    const count = this.querySelector('.count')
    const s = t(document.documentElement.lang)
    bindFilter(this, (n) => count && (count.textContent = s.people(n)))
  }
}

define(DvTeamGrid)
