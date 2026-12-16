// @ts-check
/**
 * Internal links in the CMS are written from the site root ("/de/kontakt"). The site may be served
 * from a sub path (GitHub Pages: /dvb-cms/), so every internal link goes through `href()`.
 */

let base = globalThis.document?.documentElement.dataset['base'] ?? '/'

/** Set once by the build (BASE_PATH). @param {string} path */
export const setBase = (path) => {
  base = path.endsWith('/') ? path : `${path}/`
}

/** @param {string | null | undefined} url */
export const isInternal = (url) => /^\/(?!\/)/.test(url ?? '')

/** Site URL for an internal path; anything else unchanged. @param {string | null | undefined} url */
export const href = (url) => (isInternal(url) ? base + String(url).slice(1) : (url ?? ''))

/**
 * Attributes for a link from the CMS: internal paths get the base path, web links open in a new tab.
 * @param {string | null | undefined} url
 */
export const link = (url) => {
  const external = /^https?:/.test(url ?? '')
  return { href: href(url) || null, target: external ? '_blank' : null, rel: external ? 'noopener' : null }
}
