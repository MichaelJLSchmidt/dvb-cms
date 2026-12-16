// @ts-check
/** HTML templating without a framework: escaped by default, explicit about trusted markup. */

/** Markup that is already safe (rendered by `html` or trusted CMS rich text). */
export class SafeHtml {
  /** @param {string} value */
  constructor(value) {
    this.value = value
  }
  toString() {
    return this.value
  }
}

/** @typedef {SafeHtml | string | number | boolean | null | undefined | unknown[]} Value */

/** @param {unknown} value */
export const raw = (value) => new SafeHtml(value == null ? '' : String(value))

/** @type {Record<string, string>} */
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

/** @param {unknown} value */
export const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ENTITIES[c])

/** @param {unknown} value @returns {string} */
const part = (value) => {
  if (value == null || value === false || value === true) return ''
  if (value instanceof SafeHtml) return value.value
  if (Array.isArray(value)) return value.map(part).join('')
  return escape(value)
}

/**
 * Tagged template: interpolated values are escaped, `html`/`raw` results are kept,
 * arrays are joined and null/false/true render nothing (so `${cond && html`…`}` works).
 * @param {TemplateStringsArray} strings
 * @param {Value[]} values
 */
export const html = (strings, ...values) =>
  new SafeHtml(strings.reduce((out, s, i) => out + s + (i < values.length ? part(values[i]) : ''), ''))

/**
 * Attribute list from an object. `true` → boolean attribute; null, undefined, false and '' are left out.
 * @param {Record<string, string | number | boolean | null | undefined>} map
 */
export const attrs = (map) =>
  raw(
    Object.entries(map)
      .filter(([, v]) => v != null && v !== false && v !== '')
      .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${escape(v)}"`))
      .join(''),
  )

/**
 * Attributes for an element that fades in on scroll (see lib/motion.js).
 * @param {number} [delay] milliseconds
 */
export const reveal = (delay = 0) => raw(delay ? ` data-reveal style="--delay:${delay}ms"` : ' data-reveal')
