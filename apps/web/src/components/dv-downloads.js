// @ts-check
import { attrs, html, reveal } from '../lib/html.js'
import { fileSize } from '../lib/format.js'
import { t } from '../lib/i18n.js'
import { DvElement, define } from './dv-element.js'
import { sectionHead } from './parts.js'

/** Files to download: type, title, short description and size. */
export class DvDownloads extends DvElement {
  static tag = 'dv-downloads'

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ eyebrow, heading, files = [] }, { locale }) {
    /** @type {import('../lib/types.js').File[]} */
    const list = files.filter((/** @type {any} */ f) => f && typeof f === 'object' && f.url)
    if (!list.length) return ''
    const s = t(locale)
    return html`<div class="wrap">
      ${sectionHead({ eyebrow, heading })}
      <ul>
        ${list.map(
          (f, i) => html`<li${reveal(Math.min(i, 5) * 70)}>
            <a${attrs({ href: f.url, download: f.filename, target: '_blank', rel: 'noopener' })}>
              <span class="type" aria-hidden="true">${f.type || 'FILE'}</span>
              <span class="text">
                <b>${f.title}</b>
                ${f.description && html`<span>${f.description}</span>`}
              </span>
              <span class="meta">${[f.type, fileSize(f.size)].filter(Boolean).join(' · ')}</span>
              <span class="go"><span class="visually-hidden">${s.download}</span><span aria-hidden="true">↓</span></span>
            </a>
          </li>`,
        )}
      </ul>
    </div>`
  }
}

define(DvDownloads)
