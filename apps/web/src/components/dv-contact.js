// @ts-check
import { beats } from '../lib/beats.js'
import { html, reveal } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { DvElement, define } from './dv-element.js'

/** @param {string} phone */
const tel = (phone) => `tel:${phone.replaceAll(' ', '')}`

/** Contact details from the site settings, beside a headline. Prerendered only (needs the content). */
export class DvContact extends DvElement {
  static tag = 'dv-contact'

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ heading, text }, { locale, content }) {
    const c = content?.locale(locale).site.contact ?? {}
    const s = t(locale)
    return html`<div class="wrap">
      <div${reveal()}>
        ${heading && html`<h2>${beats(heading)}</h2>`}
        ${text && html`<p class="lead">${text}</p>`}
      </div>
      <dl${reveal(120)}>
        ${
          c.address &&
          html`<div>
            <dt>${s.address}</dt>
            <dd class="addr">${c.address}</dd>
          </div>`
        }
        ${
          c.phone &&
          html`<div>
            <dt>${s.phone}</dt>
            <dd><a class="ln" href="${tel(c.phone)}">${c.phone}</a></dd>
          </div>`
        }
        ${
          c.email &&
          html`<div>
            <dt>${s.email}</dt>
            <dd><a class="ln" href="mailto:${c.email}">${c.email}</a></dd>
          </div>`
        }
        ${
          c.supportPhone &&
          html`<div>
            <dt>${s.support}</dt>
            <dd><a class="ln" href="${tel(c.supportPhone)}">${c.supportPhone}</a></dd>
          </div>`
        }
      </dl>
    </div>`
  }
}

define(DvContact)
