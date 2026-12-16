// @ts-check
import { beats } from '../lib/beats.js'
import { attrs, html, reveal } from '../lib/html.js'
import { roll } from '../lib/roll.js'
import { link } from '../lib/url.js'

/** Shared markup pieces of the blocks. */

/**
 * Section opening: mono label, two-beat headline and an optional lead beside it.
 * @param {{ eyebrow?: string | null, heading?: string | null, lead?: string | null }} props
 */
export const sectionHead = ({ eyebrow, heading, lead }) =>
  (eyebrow || heading || lead) &&
  html`<header class="section-head" ${reveal()}>
    ${eyebrow && html`<p class="label">${eyebrow}</p>`} ${heading && html`<h2>${beats(heading)}</h2>`}
    ${lead && html`<p class="lead">${lead}</p>`}
  </header>`

/**
 * Label and headline for blocks that set their own layout (no lead beside the headline).
 * @param {{ eyebrow?: string | null, heading?: string | null }} props
 */
export const sectionTitle = ({ eyebrow, heading }) =>
  html`${eyebrow && html`<p class="label">${eyebrow}</p>`} ${heading && html`<h2>${beats(heading)}</h2>`}`

/**
 * Button from a CMS link; nothing when the link has no label.
 * @param {{ label?: string | null, href?: string | null } | null | undefined} target
 * @param {'' | 'line'} [style]
 */
export const button = (target, style = '') =>
  target?.label &&
  html`<a class="btn${style ? ` ${style}` : ''}" ${attrs(link(target.href))}
    >${roll(target.label)} <span class="ar" aria-hidden="true">→</span></a
  >`

/** «Mehr erfahren →» @param {string} label */
export const more = (label) =>
  html`<span class="more">${label} <span class="ar" aria-hidden="true">→</span></span>`
