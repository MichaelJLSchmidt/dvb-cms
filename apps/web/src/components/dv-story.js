// @ts-check
import { html } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'
import { sectionHead } from './parts.js'

/**
 * Scroll story (always dark): while the reader scrolls, the network graphic stays in place and
 * grows step by step around an amber core; the step bar below follows the scroll position.
 * Each step adds its terms as nodes; the current step burns amber, earlier ones fade to white.
 * Without JavaScript the whole network and all step texts are shown at once.
 */

/** Graphic box. */
const W = 1000
const H = 560
const CX = W / 2
const CY = H / 2

/** @typedef {{ title: string, text?: string | null, nodes?: string | null }} Step */
/** @typedef {{ x: number, y: number, angle: number, label: string, step: number }} Node */

/** Terms of a step: «Ziele, Prozesse, Gesetz» → three nodes (at most three). @param {Step} step */
const terms = (step) =>
  String(step.nodes ?? '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 3)

/**
 * Places all nodes on two ellipses around the core, step after step clockwise.
 * @param {Step[]} steps @returns {Node[]}
 */
const layout = (steps) => {
  const labelled = steps.flatMap((step, s) => terms(step).map((label) => ({ label, step: s })))
  const count = Math.max(labelled.length, 1)
  return labelled.map(({ label, step }, i) => {
    const angle = -Math.PI * 0.8 + (i / count) * Math.PI * 2
    const [rx, ry] = i % 2 ? [345, 205] : [235, 140]
    return { x: CX + Math.cos(angle) * rx, y: CY + Math.sin(angle) * ry, angle, label, step }
  })
}

/**
 * Lines of the network: the core to the first node of each step, then along the step's nodes,
 * and every step's first node back to the previous step's last.
 * @param {Node[]} nodes @returns {{ d: string, step: number }[]}
 */
const edges = (nodes) =>
  nodes.map((node, i) => {
    const prev = nodes[i - 1]
    const from = !prev ? { x: CX, y: CY } : prev
    const lines = [`M${from.x.toFixed(1)} ${from.y.toFixed(1)}L${node.x.toFixed(1)} ${node.y.toFixed(1)}`]
    if (prev && prev.step !== node.step) lines.push(`M${CX} ${CY}L${node.x.toFixed(1)} ${node.y.toFixed(1)}`)
    return { d: lines.join(''), step: node.step }
  })

/**
 * Node label on the outer side of the node, so it stays clear of the lines towards the core.
 * @param {Node} node
 */
const label = ({ angle, label: text }) => {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
  const anchor = cos > 0.35 ? 'start' : cos < -0.35 ? 'end' : 'middle'
  const x = anchor === 'start' ? 16 : anchor === 'end' ? -16 : 0
  const y = anchor === 'middle' ? (sin < 0 ? -18 : 28) : 5
  return html`<text x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`
}

/** Hexagon around the core. */
const HEX = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i + Math.PI / 6
  return `${(Math.cos(a) * 34).toFixed(1)},${(Math.sin(a) * 34).toFixed(1)}`
}).join(' ')

export class DvStory extends DvElement {
  static tag = 'dv-story'

  /** @param {Record<string, any>} props */
  static host({ anchor }) {
    return { id: anchor, 'data-zone': 'dark' }
  }

  /** @param {{ eyebrow?: string, heading?: string, lead?: string, steps?: Step[] }} props */
  static render({ eyebrow, heading, lead, steps = [] }) {
    const nodes = layout(steps)
    const last = steps.length - 1
    return html` <div class="head">${sectionHead({ eyebrow, heading, lead })}</div>
      <div class="track" style="--steps:${steps.length}">
        <div class="stage">
          <svg class="net" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">
            <rect
              class="orbit on"
              data-s="${last}"
              x="40"
              y="20"
              width="${W - 80}"
              height="${H - 40}"
              rx="${(H - 40) / 2}"
              pathLength="1"
            />
            ${edges(nodes).map((e) => html`<path class="edge on" data-s="${e.step}" d="${e.d}" pathLength="1" />`)}
            ${nodes.map(
              (n) =>
                html`<g transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})"
                  ><g class="node on" data-s="${n.step}">
                    <circle r="7" />
                    ${label(n)}
                  </g></g
                >`,
            )}
            <g class="core" transform="translate(${CX} ${CY})">
              <circle class="pulse" r="34" />
              <polygon points="${HEX}" />
              <circle r="7" />
            </g>
          </svg>
          <ol class="steps">
            ${steps.map(
              (step, i) =>
                html`<li data-s="${i}">
                  <span class="bar"><i></i></span>
                  <b><span class="no">${String(i + 1).padStart(2, '0')}</span> ${step.title}</b>
                  ${step.text && html`<p>${step.text}</p>`}
                </li>`,
            )}
          </ol>
        </div>
      </div>`
  }

  /** @type {AbortController | undefined} */
  #listeners
  /** @type {IntersectionObserver | undefined} */
  #viewport
  #step = -2
  #frame = 0

  connected() {
    const track = this.querySelector('.track')
    if (!(track instanceof HTMLElement)) return
    const count = this.querySelectorAll('.steps li').length
    this.classList.add('live')

    const update = () => {
      this.#frame = 0
      const box = track.getBoundingClientRect()
      const progress = Math.min(Math.max(-box.top / Math.max(box.height - innerHeight, 1), 0), 1)
      const exact = progress * count
      for (const li of /** @type {NodeListOf<HTMLElement>} */ (this.querySelectorAll('.steps li'))) {
        const s = Number(li.dataset['s'])
        li.style.setProperty('--p', String(Math.min(Math.max(exact - s, 0), 1)))
      }
      this.#show(Math.min(Math.floor(exact), count - 1))
    }
    const schedule = () => (this.#frame ||= requestAnimationFrame(update))

    // listen to scrolling only while the story is on screen
    this.#viewport = new IntersectionObserver(([entry]) => {
      this.#listeners?.abort()
      if (!entry.isIntersecting) return
      this.#listeners = new AbortController()
      addEventListener('scroll', schedule, { passive: true, signal: this.#listeners.signal })
      addEventListener('resize', schedule, { passive: true, signal: this.#listeners.signal })
      schedule()
    })
    this.#viewport.observe(track)
    update()
  }

  disconnected() {
    this.#listeners?.abort()
    this.#viewport?.disconnect()
    cancelAnimationFrame(this.#frame)
    this.#frame = 0
  }

  /** Marks what belongs to the steps so far (`on`) and to the current one (`now`). @param {number} step */
  #show(step) {
    if (step === this.#step) return
    this.#step = step
    for (const el of this.querySelectorAll('[data-s]')) {
      const s = Number(/** @type {HTMLElement | SVGElement} */ (el).dataset['s'])
      el.classList.toggle('on', s <= step)
      el.classList.toggle('now', s === step)
      el.classList.toggle('done', s < step)
    }
  }
}

define(DvStory)
