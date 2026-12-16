// @ts-check
import { renderBlocks } from '../components/blocks.js'
import { DvBreadcrumb } from '../components/dv-breadcrumb.js'
import { renderElement } from '../components/dv-element.js'
import { DvHero } from '../components/dv-hero.js'
import { DvMedia } from '../components/dv-media.js'
import { DvPosts } from '../components/dv-posts.js'
import { longDate } from '../lib/format.js'
import { html } from '../lib/html.js'
import { POST_BASE, t } from '../lib/i18n.js'
import { breadcrumbJsonLd, trail } from './cms-page.js'
import { document } from './document.js'

/**
 * One insight: kind and date, title, short text and picture, then its blocks; at the end the
 * three newest other insights. Sits under the insights overview in the breadcrumb.
 * @param {import('./document.js').PageContext} ctx @param {import('../lib/types.js').Post} post
 */
export const postPage = (ctx, post) => {
  const { locale, content } = ctx
  const s = t(locale)
  const rctx = { locale, content }
  const path = content.postUrl(locale, post)
  const overview = content.locale(locale).pages.find((p) => p.path === POST_BASE)
  const steps = trail(ctx, overview ? [...content.ancestors(locale, overview), overview] : [])
  const eyebrow = [s.categories[post.category], longDate(post.date, locale), post.customer].filter(Boolean).join(' · ')
  return document(ctx, {
    seo: {
      title: post.meta.title || post.title,
      description: post.meta.description || post.excerpt,
      path,
      image: post.meta.image?.wide ?? post.image?.wide,
      alternates: content.alternates(locale, { post }),
      jsonLd: breadcrumbJsonLd(content.siteUrl, [...steps, { title: post.title, url: path }]),
    },
    body: html`${renderElement(DvBreadcrumb, { trail: steps }, rctx)}
      ${renderElement(DvHero, { variant: 'paper', eyebrow, heading: post.title, lead: post.excerpt }, rctx)}
      ${post.image && renderElement(DvMedia, { image: post.image }, rctx)} ${renderBlocks(post.layout, rctx)}
      ${renderElement(
        DvPosts,
        {
          eyebrow: 'Insights',
          heading: s.morePosts,
          exclude: post.id,
          limit: 3,
          link: overview ? { label: s.allPosts, href: content.pageUrl(locale, overview) } : null,
        },
        rctx,
      )}`,
  })
}
