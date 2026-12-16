// @ts-check
import { attrs, html, reveal } from '../lib/html.js'
import { longDate } from '../lib/format.js'
import { t } from '../lib/i18n.js'
import { href } from '../lib/url.js'
import { DvElement, define, renderElement } from './dv-element.js'
import { DvLineArt } from './dv-line-art.js'
import { bindFilter, filterChips } from './filter.js'
import { button, more, sectionHead } from './parts.js'

/** @typedef {import('../lib/types.js').Post} Post */

/** Drawing for posts without a picture, by kind. */
const ART = /** @type {const} */ ({ news: 'wave', referenz: 'rings', produkt: 'bars', fachbeitrag: 'nodes' })

/**
 * Insights from the CMS as cards: the newest (optionally of some kinds only), or hand-picked ones.
 * With a filter, the cards can be narrowed down by kind. Prerendered only (needs the content).
 */
export class DvPosts extends DvElement {
  static tag = 'dv-posts'

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ eyebrow, heading, lead, categories = [], limit = 3, showFilter, selected = [], link, exclude }, ctx) {
    const { locale, content } = ctx
    if (!content) return ''
    const s = t(locale)
    const all = content.posts(locale)
    const picked = /** @type {number[]} */ (selected.map((/** @type {any} */ p) => (typeof p === 'object' ? p?.id : p)))
    /** @type {Post[]} */
    const posts = picked.length
      ? picked.map((id) => all.find((p) => p.id === id)).filter((p) => p !== undefined)
      : all
          .filter((p) => p.id !== exclude && (!categories?.length || categories.includes(p.category)))
          .slice(0, limit > 0 ? limit : undefined)
    const kinds = [...new Set(posts.map((p) => p.category))]
    return html`<div class="wrap">
      ${sectionHead({ eyebrow, heading, lead })}
      ${showFilter && kinds.length > 1 && filterChips(s.filterPosts, s.all, kinds.map((k) => ({ key: k, title: s.categories[k] })))}
      ${posts.length
        ? html`<ul>
            ${posts.map(
              (post, i) => html`<li${attrs({ 'data-branch': post.category })}${reveal(Math.min(i, 5) * 90)}>
                <a class="card" href="${href(content.postUrl(locale, post))}">
                  <div class="pic">
                    ${post.image
                      ? html`<img${attrs({ src: post.image.url, alt: post.image.alt, loading: 'lazy', decoding: 'async' })} />`
                      : renderElement(DvLineArt, { kind: ART[post.category] ?? 'wave' }, ctx)}
                  </div>
                  <p class="label">${s.categories[post.category]} · <time datetime="${post.date.slice(0, 10)}">${longDate(post.date, locale)}</time></p>
                  <h3>${post.title}</h3>
                  ${post.excerpt && html`<p class="excerpt">${post.excerpt}</p>`} ${more(s.more)}
                </a>
              </li>`,
            )}
          </ul>`
        : html`<p class="empty">${s.noPosts}</p>`}
      ${link?.label && html`<div class="all">${button(link, 'line')}</div>`}
    </div>`
  }

  connected() {
    bindFilter(this)
  }
}

define(DvPosts)
