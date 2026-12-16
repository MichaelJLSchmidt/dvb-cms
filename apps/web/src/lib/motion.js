// @ts-check
/** Page-wide motion. All of it is progressive: without JavaScript the content is simply there. */

/** @type {IntersectionObserver | undefined} */
let revealer

/** Pause between elements that come into view together, in ms. */
const STAGGER = 120

/**
 * Fades [data-reveal] elements in when they scroll into view (CSS in styles/base.css).
 * Elements that arrive together follow each other in a short stagger.
 * @param {ParentNode} [root]
 */
export const reveal = (root = document) => {
  if (!('IntersectionObserver' in globalThis)) return
  revealer ??= new IntersectionObserver(
    (entries) => {
      let n = 0
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const el = /** @type {HTMLElement} */ (entry.target)
        if (n && !el.style.getPropertyValue('--delay')) el.style.setProperty('--delay', `${n * STAGGER}ms`)
        n++
        el.classList.add('in')
        revealer?.unobserve(el)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  for (const el of root.querySelectorAll('[data-reveal]:not(.in)')) revealer.observe(el)
}

/**
 * While a dark section ([data-zone="dark"]) crosses the middle of the viewport, the whole page
 * turns dark; after it, light again. The theme colours are registered custom properties, so
 * the change is one smooth transition (styles/tokens.css).
 */
export const zones = () => {
  const dark = new Set()
  const root = document.documentElement
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) entry.isIntersecting ? dark.add(entry.target) : dark.delete(entry.target)
      root.dataset['zone'] = dark.size ? 'dark' : 'light'
    },
    { rootMargin: '-50% 0px -50% 0px' },
  )
  for (const el of document.querySelectorAll('[data-zone="dark"]')) observer.observe(el)
}

export const prefersReducedMotion = () =>
  globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
