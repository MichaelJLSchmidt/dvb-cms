// @ts-check
import { html } from '../lib/html.js'
import { DvCardGrid } from './dv-card-grid.js'
import { DvContact } from './dv-contact.js'
import { DvContacts } from './dv-contacts.js'
import { DvCta } from './dv-cta.js'
import { renderElement } from './dv-element.js'
import { DvFaq } from './dv-faq.js'
import { DvFeature } from './dv-feature.js'
import { DvHero } from './dv-hero.js'
import { DvJobList } from './dv-job-list.js'
import { DvJobTeaser } from './dv-job-teaser.js'
import { DvLogos } from './dv-logos.js'
import { DvMedia } from './dv-media.js'
import { DvNumbered } from './dv-numbered.js'
import { DvReference } from './dv-reference.js'
import { DvStats } from './dv-stats.js'
import { DvStory } from './dv-story.js'
import { DvTeamGrid } from './dv-team-grid.js'
import { DvText } from './dv-text.js'
import { DvForm } from './dv-form.js'
import { DvPosts } from './dv-posts.js'
import { DvDownloads } from './dv-downloads.js'
import { DvQuote } from './dv-quote.js'
import { DvVideo } from './dv-video.js'
import { DvGallery } from './dv-gallery.js'
import { DvSplit } from './dv-split.js'

/** Payload block slug → element. One block in the CMS is one web component on the site. */
export const BLOCKS = {
  hero: DvHero,
  text: DvText,
  split: DvSplit,
  media: DvMedia,
  gallery: DvGallery,
  video: DvVideo,
  quote: DvQuote,
  stats: DvStats,
  logos: DvLogos,
  cardGrid: DvCardGrid,
  feature: DvFeature,
  story: DvStory,
  numbered: DvNumbered,
  reference: DvReference,
  posts: DvPosts,
  jobList: DvJobList,
  jobTeaser: DvJobTeaser,
  teamGrid: DvTeamGrid,
  faq: DvFaq,
  contacts: DvContacts,
  contact: DvContact,
  form: DvForm,
  downloads: DvDownloads,
  cta: DvCta,
}

/**
 * @param {import('../lib/types.js').Block[]} blocks
 * @param {import('./dv-element.js').RenderContext} ctx
 */
export const renderBlocks = (blocks, ctx) =>
  html`${blocks.map((block) => {
    const Element = BLOCKS[/** @type {keyof typeof BLOCKS} */ (block.blockType)]
    return Element ? renderElement(Element, block, ctx) : ''
  })}`
