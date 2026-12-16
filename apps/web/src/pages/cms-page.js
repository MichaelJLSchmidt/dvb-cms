// @ts-check
import { renderBlocks } from '../components/blocks.js'
import { document } from './document.js'

/**
 * Any page built in the CMS from blocks.
 * @param {import('./document.js').PageContext} ctx @param {import('../lib/types.js').Page} page
 */
export const cmsPage = (ctx, page) => {
  const { locale, content } = ctx
  const first = page.layout[0]
  return document(ctx, {
    zone: first?.blockType === 'hero' && first['variant'] === 'night' ? 'dark' : 'light',
    seo: {
      title: page.meta.title || page.title,
      description: page.meta.description,
      path: content.pageUrl(locale, page),
      image: page.meta.image?.wide,
      alternates: content.alternates(locale, { page }),
    },
    body: renderBlocks(page.layout, { locale, content }),
  })
}
