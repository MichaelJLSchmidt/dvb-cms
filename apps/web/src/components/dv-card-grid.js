// @ts-check
import { attrs, html, reveal } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { link } from '../lib/url.js'
import { DvElement, define, renderElement } from './dv-element.js'
import { DvLineArt, isArt } from './dv-line-art.js'
import { more, sectionHead } from './parts.js'

/**
 * @typedef {{ title: string, text?: string | null, href?: string | null, art?: string | null,
 *   image?: import('../lib/types.js').Image | null }} Card
 */

/** Capability cards: a line drawing (or image), title, short text and «Mehr erfahren». */
export class DvCardGrid extends DvElement {
  static tag = 'dv-card-grid'

  /**
   * @param {{ eyebrow?: string, heading?: string, lead?: string, cards?: Card[] }} props
   * @param {import('./dv-element.js').RenderContext} ctx
   */
  static render({ eyebrow, heading, lead, cards = [] }, ctx) {
    /** @param {Card} card */
    const body = (card) => html`
      ${isArt(card.art) ? renderElement(DvLineArt, { kind: card.art }, ctx) : card.image && html`<img${attrs({ src: card.image.url, alt: card.image.alt, loading: 'lazy', decoding: 'async' })} />`}
      <h3>${card.title}</h3>
      ${card.text && html`<p>${card.text}</p>`}
      ${card.href && more(t(ctx.locale).more)}`
    return html`<div class="wrap">
      ${sectionHead({ eyebrow, heading, lead })}
      <ul>
        ${cards.map(
          (card, i) =>
            html`<li${reveal(i * 90)}>${card.href ? html`<a class="card"${attrs(link(card.href))}>${body(card)}</a>` : html`<div class="card">${body(card)}</div>`}</li>`,
        )}
      </ul>
    </div>`
  }
}

define(DvCardGrid)
