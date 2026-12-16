// @ts-check
import { JOB_BASE, LOCALES } from './i18n.js'

/**
 * @typedef {import('./types.js').ContentData} ContentData
 * @typedef {import('./types.js').Locale} Locale
 * @typedef {import('./types.js').Page} Page
 * @typedef {import('./types.js').Job} Job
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

  /** @param {Locale} locale */
  nav(locale) {
    return this.locale(locale)
      .pages.filter((p) => p.showInNav)
      .sort((a, b) => a.navOrder - b.navOrder)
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
   * @param {Locale} target @param {{ page?: Page, job?: Job }} ref
   */
  translationUrl(target, { page, job }) {
    const otherPage = page && this.locale(target).pages.find((p) => p.id === page.id)
    if (otherPage) return this.pageUrl(target, otherPage)
    const otherJob = job && this.locale(target).jobs.find((j) => j.id === job.id)
    if (otherJob) return this.jobUrl(target, otherJob)
    return `/${target}`
  }

  /** URL of this page in every language, for hreflang. @param {Locale} locale @param {{ page?: Page, job?: Job }} ref */
  alternates(locale, ref) {
    return Object.fromEntries(
      LOCALES.map((l) => [
        l,
        l === locale
          ? ref.page
            ? this.pageUrl(l, ref.page)
            : this.jobUrl(l, /** @type {Job} */ (ref.job))
          : this.translationUrl(l, ref),
      ]),
    )
  }
}
