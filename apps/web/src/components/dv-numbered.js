// @ts-check
import { html, reveal } from '../lib/html.js'
import { DvElement, define, renderElement } from './dv-element.js'
import { DvLineArt, isArt } from './dv-line-art.js'
import { sectionHead } from './parts.js'

/** Numbered rows («01 Kantone & Gemeinden …»), each with a small line drawing. */
export class DvNumbered extends DvElement {
  static tag = 'dv-numbered'

  /**
   * @param {{ eyebrow?: string, heading?: string, lead?: string, items?: { title: string, text?: string | null, art?: string | null }[] }} props
   * @param {import('./dv-element.js').RenderContext} ctx
   */
  static render({ eyebrow, heading, lead, items = [] }, ctx) {
    return html`<div class="wrap">
      ${sectionHead({ eyebrow, heading, lead })}
      <ol>
        ${items.map(
          (item, i) => html`<li${reveal(i * 70)}>
            <span class="n">${String(i + 1).padStart(2, '0')}</span>
            <h3>${item.title}</h3>
            ${item.text && html`<p>${item.text}</p>`}
            ${isArt(item.art) && renderElement(DvLineArt, { kind: item.art }, ctx)}
          </li>`,
        )}
      </ol>
    </div>`
  }
}

define(DvNumbered)
