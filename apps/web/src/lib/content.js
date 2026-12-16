// @ts-check
import { JOB_BASE, LOCALES, POST_BASE } from './i18n.js'

/**
 * @typedef {import('./types.js').ContentData} ContentData
 * @typedef {import('./types.js').Locale} Locale
 * @typedef {import('./types.js').Page} Page
 * @typedef {import('./types.js').Job} Job
 * @typedef {import('./types.js').Post} Post
 */

/** Read-only queries over the content snapshot pulled from Payload at build time. */
export class Content {
  /** @param {ContentData} data */
  constructor(data) {
    this.data = data
    this.siteUrl = (data.siteUrl ?? 'https://michaeljlschmidt.github.io/dvb-cms').replace(/\/$/, '')
  }

  /** @param {Locale} locale */
  locale(locale) {
    return this.data.locales[locale]
  }

  /** Top level of the menu: pages marked «Im Menü» without a parent page. @param {Locale} locale */
  nav(locale) {
    return this.locale(locale)
      .pages.filter((p) => p.showInNav && !p.parent)
      .sort((a, b) => a.navOrder - b.navOrder)
  }

  /** Sub-menu of a page: its children marked «Im Menü». @param {Locale} locale @param {Page} page */
  children(locale, page) {
    return this.locale(locale)
      .pages.filter((p) => p.showInNav && p.parent === page.id)
      .sort((a, b) => a.navOrder - b.navOrder)
  }

  /** Pages linked in the footer (Impressum, Datenschutz). @param {Locale} locale */
  footer(locale) {
    return this.locale(locale)
      .pages.filter((p) => p.showInFooter)
      .sort((a, b) => a.navOrder - b.navOrder)
  }

  /** The parent pages above a page, top first. @param {Locale} locale @param {Page} page */
  ancestors(locale, page) {
    const pages = this.locale(locale).pages
    /** @type {Page[]} */
    const chain = []
    let parent = pages.find((p) => p.id === page.parent)
    while (parent && !chain.includes(parent)) {
      chain.unshift(parent)
      parent = pages.find((p) => p.id === parent?.parent)
    }
    return chain
  }

  /** Published posts, newest first. @param {Locale} locale */
  posts(locale) {
    return this.locale(locale).posts ?? []
  }

  /** @param {Locale} locale @param {Pick<Post, 'slug'>} post */
  postUrl(locale, post) {
    return `/${locale}/${POST_BASE}/${post.slug}`
  }

  /** The CMS the content came from (forms send there). */
  get cmsUrl() {
    return this.data.source?.replace(/\/$/, '') ?? ''
  }

  /** @param {Locale} locale @param {Pick<Page, 'path'>} page */
  pageUrl(locale, page) {
    return `/${locale}${page.path ? `/${page.path}` : ''}`
  }

  /** @param {Locale} locale @param {Pick<Job, 'slug'>} job */
  jobUrl(locale, job) {
    return `/${locale}/${JOB_BASE[locale]}/${job.slug}`
  }

  /**
   * The same page or job in another language, falling back to that language's home page.
   * @param {Locale} target @param {{ page?: Page, job?: Job, post?: Post }} ref
   */
  translationUrl(target, { page, job, post }) {
    const otherPost = post && this.posts(target).find((p) => p.id === post.id)
    if (otherPost) return this.postUrl(target, otherPost)
    const otherPage = page && this.locale(target).pages.find((p) => p.id === page.id)
    if (otherPage) return this.pageUrl(target, otherPage)
    const otherJob = job && this.locale(target).jobs.find((j) => j.id === job.id)
    if (otherJob) return this.jobUrl(target, otherJob)
    return `/${target}`
  }

  /** URL of this page in every language, for hreflang. @param {Locale} locale @param {{ page?: Page, job?: Job, post?: Post }} ref */
  alternates(locale, ref) {
    /** @param {Locale} l */
    const own = (l) =>
      ref.page ? this.pageUrl(l, ref.page) : ref.post ? this.postUrl(l, ref.post) : this.jobUrl(l, /** @type {Job} */ (ref.job))
    return Object.fromEntries(LOCALES.map((l) => [l, l === locale ? own(l) : this.translationUrl(l, ref)]))
  }
}
