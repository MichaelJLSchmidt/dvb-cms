// @ts-check
import { renderBlocks } from '../components/blocks.js'
import { DvBreadcrumb } from '../components/dv-breadcrumb.js'
import { renderElement } from '../components/dv-element.js'
import { html } from '../lib/html.js'
import { document } from './document.js'

/**
 * Trail of a page for the breadcrumb: home and the parent pages (not the page itself).
 * @param {import('./document.js').PageContext} ctx @param {import('../lib/types.js').Page[]} ancestors
 */
export const trail = ({ locale, content }, ancestors) => {
  const home = content.locale(locale).pages.find((p) => !p.path)
  return [...(home ? [home] : []), ...ancestors].map((p) => ({ title: p.title, url: content.pageUrl(locale, p) }))
}

/**
 * schema.org BreadcrumbList for search engines.
 * @param {string} siteUrl @param {{ title: string, url: string }[]} steps
 */
export const breadcrumbJsonLd = (siteUrl, steps) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: steps.map((step, i) => ({ '@type': 'ListItem', position: i + 1, name: step.title, item: siteUrl + step.url })),
})

/**
 * Any page built in the CMS from blocks. Sub-pages show where they sit (breadcrumb).
 * @param {import('./document.js').PageContext} ctx @param {import('../lib/types.js').Page} page
 */
export const cmsPage = (ctx, page) => {
  const { locale, content } = ctx
  const first = page.layout[0]
  const ancestors = content.ancestors(locale, page)
  const steps = ancestors.length ? trail(ctx, ancestors) : []
  const path = content.pageUrl(locale, page)
  return document(ctx, {
    zone: first?.blockType === 'hero' && first['variant'] === 'night' ? 'dark' : 'light',
    seo: {
      title: page.meta.title || page.title,
      description: page.meta.description,
      path,
      image: page.meta.image?.wide,
      alternates: content.alternates(locale, { page }),
      jsonLd: steps.length ? breadcrumbJsonLd(content.siteUrl, [...steps, { title: page.title, url: path }]) : undefined,
    },
    body: html`${steps.length ? renderElement(DvBreadcrumb, { trail: steps }, { locale, content }) : ''}${renderBlocks(page.layout, { locale, content })}`,
  })
}
