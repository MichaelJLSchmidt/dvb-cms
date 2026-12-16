// @ts-check
import { html } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'

const format = new Intl.DateTimeFormat('de-CH', {
  timeZone: 'Europe/Zurich',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

/** Live local time in Bern, ticking: «am Puls der Zeit». Empty until the browser fills it in. */
export class DvClock extends DvElement {
  static tag = 'dv-clock'

  /** @param {{ label?: string }} props */
  static render({ label = '' }) {
    return html`<span class="dot" aria-hidden="true"></span><span class="visually-hidden">${label}</span
      ><time></time>`
  }

  /** @type {ReturnType<typeof setInterval> | undefined} */
  #timer

  connected() {
    const time = this.querySelector('time')
    if (!time) return
    const tick = () => {
      const now = new Date()
      time.textContent = `Bern ${format.format(now)}`
      time.dateTime = now.toISOString()
    }
    tick()
    this.#timer = setInterval(tick, 1000)
  }

  disconnected() {
    clearInterval(this.#timer)
  }
}

define(DvClock)
