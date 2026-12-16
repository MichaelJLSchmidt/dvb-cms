// @ts-check
import { attrs, html } from '../lib/html.js'
import { reveal } from '../lib/motion.js'

/**
 * @typedef {import('../lib/types.js').Locale} Locale
 * @typedef {{ locale: Locale, content?: import('../lib/content.js').Content }} RenderContext
 * @typedef {Record<string, any>} Props
 */

/** Node has no DOM: there the elements are only used to prerender markup. */
const Base = /** @type {typeof HTMLElement} */ (globalThis.HTMLElement ?? class {})

/**
 * Base class of every dv-* element. Elements use the light DOM so the site CSS applies and the
 * markup is indexable:
 * - at build time, `render()` prerenders the markup into the static HTML,
 * - in the browser, the element finds that markup and only adds behaviour (`connected()`),
 * - used on its own (no children), it renders itself from its attributes and `data` property.
 */
export class DvElement extends Base {
  /** Custom element name. */
  static tag = ''

  /**
   * Inner markup for the given props. Pure function: runs in Node and in the browser.
   * @param {Props} _props @param {RenderContext} _ctx
   * @returns {import('../lib/html.js').SafeHtml | string}
   */
  static render(_props, _ctx) {
    return ''
  }

  /** Attributes of the element itself (anchor, variant, …). @param {Props} props @returns {Record<string, any>} */
  static host(props) {
    return { id: props['anchor'] }
  }

  /** @type {Props} */
  #data = {}

  /** List and object props, e.g. `el.data = { items: [...] }`. */
  get data() {
    return this.#data
  }

  set data(value) {
    this.#data = value
    this.update()
  }

  connectedCallback() {
    if (!this.firstElementChild) this.update()
    this.connected()
  }

  disconnectedCallback() {
    this.disconnected()
  }

  /** Behaviour hook, called once the markup is in place. */
  connected() {}

  /** Clean-up hook (observers, timers, listeners on window). */
  disconnected() {}

  /** Props from kebab-case attributes plus `data`. */
  get props() {
    /** @type {Props} */
    const props = {}
    for (const { name, value } of this.attributes)
      props[name.replace(/-(\w)/g, (_, c) => c.toUpperCase())] = value
    return { ...props, ...this.#data }
  }

  /** Renders the element from its props (standalone use). */
  update() {
    const Element = /** @type {typeof DvElement} */ (this.constructor)
    const locale = /** @type {Locale} */ (document.documentElement.lang === 'fr' ? 'fr' : 'de')
    const props = this.props
    for (const [name, value] of Object.entries(Element.host(props))) {
      if (value != null && value !== false) this.setAttribute(name, value === true ? '' : String(value))
    }
    this.innerHTML = String(Element.render(props, { locale }))
    reveal(this)
  }
}

/**
 * Prerendered element: host tag with its attributes around its markup.
 * @param {typeof DvElement} Element @param {Props} props @param {RenderContext} ctx
 */
export const renderElement = (Element, props, ctx) =>
  html`<${Element.tag}${attrs(Element.host(props))}>${Element.render(props, ctx)}</${Element.tag}>`

/** Registers the element in the browser; a no-op in Node. @param {typeof DvElement} Element */
export const define = (Element) => {
  if (globalThis.customElements && !customElements.get(Element.tag))
    customElements.define(Element.tag, Element)
}
