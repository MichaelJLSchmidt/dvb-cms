// @ts-check
import { beats } from '../lib/beats.js'
import { attrs, html, reveal } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { workload } from '../lib/format.js'
import { href } from '../lib/url.js'
import { DvElement, define } from './dv-element.js'
import { bindFilter, filterChips } from './filter.js'

/** Open positions, filterable by branch. Prerendered only (needs the content). */
export class DvJobList extends DvElement {
  static tag = 'dv-job-list'

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ heading, branches }, { locale, content }) {
    if (!content) return ''
    const s = t(locale)
    const { jobs: all, branches: allBranches } = content.locale(locale)
    const only = (branches ?? []).map((/** @type {number | { id: number }} */ b) =>
      typeof b === 'number' ? b : b.id,
    )
    const jobs = all.filter((j) => !only.length || (j.branch && only.includes(j.branch.id)))
    const keys = new Set(jobs.map((j) => j.branch?.key))
    const options = allBranches.filter((b) => keys.has(b.key))
    return html`<div class="wrap">
      <div class="head">
        ${heading && html`<h2${reveal()}>${beats(heading)} <sup>${jobs.length}</sup></h2>`}
        ${options.length > 1 && filterChips(s.filterJobs, s.all, options)}
      </div>
      <ul>
        ${jobs.map((job) => {
          const wl = workload(job)
          return html`<li${attrs({ 'data-branch': job.branch?.key })}>
            <a href="${href(content.jobUrl(locale, job))}">
              <span class="title">${job.title}</span>
              <span class="meta">${job.branch && html`<span>${job.branch.title}</span>`}${wl && html`<span>${wl}</span>`}<span>${job.location}</span></span>
              <span class="ar" aria-hidden="true">→</span>
            </a>
          </li>`
        })}
      </ul>
      ${!jobs.length && html`<p class="empty">${s.noJobs}</p>`}
    </div>`
  }

  connected() {
    bindFilter(this)
  }
}

define(DvJobList)
