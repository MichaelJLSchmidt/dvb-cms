// @ts-check
import { beats } from '../lib/beats.js'
import { attrs, html, reveal } from '../lib/html.js'
import { roll } from '../lib/roll.js'
import { link } from '../lib/url.js'
import { DvElement, define } from './dv-element.js'

/** Career pointer with the live number of open positions. Prerendered only (needs the content). */
export class DvJobTeaser extends DvElement {
  static tag = 'dv-job-teaser'

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ heading, text, link: target }, { locale, content }) {
    const count = content?.locale(locale).jobs.length ?? 0
    return html`<a class="wrap panel" ${attrs(link(target?.href))}${reveal()}>
      <span class="count" aria-hidden="true">${count}</span>
      <span class="copy">
        ${heading && html`<h2>${beats(heading)}</h2>`} ${text && html`<p>${text}</p>`}
        ${target?.label && html`<span class="btn">${roll(`${target.label} (${count})`)} <span class="ar" aria-hidden="true">→</span></span>`}
      </span>
    </a>`
  }
}

define(DvJobTeaser)
