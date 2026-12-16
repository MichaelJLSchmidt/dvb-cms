// @ts-check
import { html } from './html.js'

/**
 * Headlines are written in two beats, «Thema. Aussage.»: the first beat is set in the muted
 * colour, the second in ink. A headline with one sentence stays one beat.
 * @param {string} text
 * @returns {[string | null, string]}
 */
export const splitBeats = (text) => {
  const match = /^(.+?[.!?:])\s+(\S.*)$/s.exec(text.trim())
  return match ? [match[1], match[2]] : [null, text.trim()]
}

/** @param {string} text */
const words = (text) => text.split(/\s+/).filter(Boolean)

/**
 * Headline markup. With `rise`, every word slides up in turn (hero only).
 * @param {string | null | undefined} text
 * @param {{ rise?: boolean }} [options]
 */
export const beats = (text, { rise = false } = {}) => {
  const [first, second] = splitBeats(text ?? '')
  if (!rise) return html`${first && html`<span class="beat">${first}</span> `}${second}`
  let i = 0
  /** @param {string} part @param {boolean} muted */
  const rising = (part, muted) =>
    words(part).map(
      (w) => html`<span class="w${muted ? ' beat' : ''}"><span style="--i:${i++}">${w}</span></span> `,
    )
  return html`${first && rising(first, true)}${rising(second, false)}`
}
