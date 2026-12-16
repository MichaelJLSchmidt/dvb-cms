// @ts-check
import { attrs, html, raw, reveal } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { roll } from '../lib/roll.js'
import { DvElement, define } from './dv-element.js'
import { sectionTitle } from './parts.js'

/**
 * @typedef {{ blockType: string, name: string, label?: string | null, required?: boolean | null,
 *   width?: number | null, defaultValue?: string | number | boolean | null,
 *   options?: { label: string, value: string }[] | null }} FormField
 */

/** @param {FormField} field @param {string} id */
const control = (field, id) => {
  const common = { id, name: field.name, required: !!field.required }
  switch (field.blockType) {
    case 'textarea':
      return html`<textarea${attrs({ ...common, rows: 6 })}>${field.defaultValue ?? ''}</textarea>`
    case 'select':
      return html`<select${attrs(common)}>
        <option value=""></option>
        ${(field.options ?? []).map((o) => html`<option${attrs({ value: o.value, selected: o.value === field.defaultValue })}>${o.label}</option>`)}
      </select>`
    case 'checkbox':
      return html`<input${attrs({ ...common, type: 'checkbox', value: 'ja', checked: !!field.defaultValue })} />`
    default:
      return html`<input${attrs({
        ...common,
        type: field.blockType === 'email' ? 'email' : field.blockType === 'number' ? 'number' : 'text',
        value: /** @type {string | number | null | undefined} */ (field.defaultValue),
        autocomplete: field.blockType === 'email' ? 'email' : field.name === 'name' ? 'name' : field.name.startsWith('tel') ? 'tel' : null,
      })} />`
  }
}

/**
 * A form built in the CMS («Formulare»). Entries go straight to Payload («Formular-Einsendungen»);
 * afterwards the confirmation from the CMS appears in place of the form. A hidden extra field
 * catches bots. Needs JavaScript to send (the static site has no server of its own).
 */
export class DvForm extends DvElement {
  static tag = 'dv-form'

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ eyebrow, heading, text, form, anchor }, { locale, content }) {
    if (!form || typeof form !== 'object' || !content) return ''
    const s = t(locale)
    /** @type {FormField[]} */
    const fields = form.fields ?? []
    const prefix = anchor || `form-${form.id}`
    return html`<div class="wrap">
      <div class="intro" ${reveal()}>
        ${sectionTitle({ eyebrow, heading })} ${text && html`<p class="lead">${text}</p>`}
      </div>
      <form${attrs({ action: `${content.cmsUrl}/api/form-submissions`, method: 'post', 'data-form': form.id, 'data-redirect': form.confirmationType === 'redirect' ? form.redirect?.url : null })} ${reveal(120)}>
        ${fields
          .filter((f) => f.name)
          .map(
            (f) => html`<div class="field ${f.blockType}" style="--span:${Math.max(3, Math.round(((f.width || 100) / 100) * 12))}">
              ${f.blockType === 'checkbox'
                ? html`<label>${control(f, `${prefix}-${f.name}`)} <span>${f.label}${f.required ? ' *' : ''}</span></label>`
                : html`<label for="${prefix}-${f.name}">${f.label}${f.required ? html`<span aria-hidden="true"> *</span>` : ''}</label>
                    ${control(f, `${prefix}-${f.name}`)}`}
            </div>`,
          )}
        <div class="hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off" /></label></div>
        <div class="send">
          <button class="btn" type="submit">${roll(form.submitButtonLabel || 'Senden')} <span class="ar" aria-hidden="true">→</span></button>
          <p class="status" role="status" aria-live="polite"></p>
        </div>
      </form>
      ${form.confirmationMessageHtml && html`<template class="done">${raw(form.confirmationMessageHtml)}</template>`}
    </div>`
  }

  connected() {
    const form = this.querySelector('form')
    if (!form) return
    const s = t(document.documentElement.lang)
    form.addEventListener('submit', async (event) => {
      event.preventDefault()
      const status = form.querySelector('.status')
      const button = form.querySelector('button')
      const data = new FormData(form)
      if (data.get('website')) return // a bot filled the hidden field
      data.delete('website')
      const submissionData = [...data.entries()].map(([field, value]) => ({ field, value: String(value) }))
      if (status) status.textContent = s.sending
      button?.setAttribute('disabled', '')
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ form: Number(form.dataset['form']) || form.dataset['form'], submissionData }),
        })
        if (!res.ok) throw new Error(String(res.status))
        const redirect = form.dataset['redirect']
        if (redirect) return location.assign(redirect)
        const done = this.querySelector('template.done')
        const message = document.createElement('div')
        message.className = 'done prose'
        message.tabIndex = -1
        if (done instanceof HTMLTemplateElement) message.append(done.content.cloneNode(true))
        form.replaceWith(message)
        message.focus()
      } catch {
        if (status) status.textContent = s.sendError
        button?.removeAttribute('disabled')
      }
    })
  }
}

define(DvForm)
