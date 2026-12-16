// @ts-check
import { html } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { href } from '../lib/url.js'
import { DvElement, define } from './dv-element.js'

/**
 * Where a page sits: its parent pages (CMS: «Übergeordnete Seite»), as links. Shown on sub-pages,
 * and given to search engines as structured data by the page (pages/cms-page.js).
 */
export class DvBreadcrumb extends DvElement {
  static tag = 'dv-breadcrumb'

  /** @param {{ trail?: { title: string, url: string }[] }} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ trail = [] }, { locale }) {
    if (!trail.length) return ''
    return html`<nav class="wrap" aria-label="${t(locale).breadcrumb}">
      <ol>
        ${trail.map((step) => html`<li><a href="${href(step.url)}">${step.title}</a></li>`)}
      </ol>
    </nav>`
  }
}

define(DvBreadcrumb)
