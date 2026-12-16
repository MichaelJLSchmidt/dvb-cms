// @ts-check
import { html } from '../lib/html.js'

/**
 * The hero's cells: thin paper-coloured seams that split the amber light into facets, with
 * small mono tags sitting in the facets. The seams grow outward from one junction, ring by
 * ring; then the tags appear. While on screen the junctions drift a little (see `drift`).
 *
 * Geometry lives in a 1200 × 720 box, anchored to the right edge of the hero card so the
 * headline on the left stays calm.
 */
const W = 1200
const H = 720

/** Junctions and edge points. Only junctions (no `fixed`) drift. */
/** @type {Record<string, { x: number, y: number, fixed?: boolean }>} */
const NODES = {
  a: { x: 650, y: 0, fixed: true },
  b: { x: 700, y: 250 },
  c: { x: 600, y: H, fixed: true },
  d: { x: 1010, y: 0, fixed: true },
  e: { x: 950, y: 330 },
  f: { x: W, y: 180, fixed: true },
  h: { x: 830, y: 575 },
  i: { x: 880, y: H, fixed: true },
  k: { x: 1090, y: 560 },
  g: { x: W, y: 640, fixed: true },
  l: { x: 1130, y: H, fixed: true },
}

/** @typedef {string} NodeId */

/** Seams as [from, to, ring]: each seam grows away from `from`; rings follow each other. */
const SEAMS = /** @type {[NodeId, NodeId, number][]} */ ([
  ['b', 'a', 0],
  ['b', 'e', 0],
  ['b', 'h', 0],
  ['e', 'd', 1],
  ['e', 'f', 1],
  ['e', 'k', 1],
  ['h', 'c', 1],
  ['h', 'i', 1],
  ['h', 'k', 1],
  ['k', 'g', 2],
  ['k', 'l', 2],
])

/** Where the tags sit, one per facet, in the order they appear. */
const SPOTS = [
  { x: 760, y: 118 },
  { x: 1030, y: 196 },
  { x: 800, y: 420 },
  { x: 1060, y: 650 },
  { x: 905, y: 640 },
]

/** Mono type metrics for the tag outline (12 px, letter-spacing 0.04em). */
const CHAR = 7.7
const PAD = 13

/** @param {{ x: number, y: number }} p @param {{ x: number, y: number }} q */
const seamPath = (p, q) => `M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${q.x.toFixed(1)} ${q.y.toFixed(1)}`

/** Tag outline with a pointed left end. @param {string} text */
const tagShape = (text) => {
  const w = Math.round(text.length * CHAR + PAD * 2 + 6)
  return `M9 0H${w - 4}a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H9L0 13Z`
}

/**
 * The SVG. Without tags, the seams alone.
 * @param {string[]} [tags]
 */
export const cells = (tags = []) =>
  html` <svg
    class="cells"
    viewBox="0 0 ${W} ${H}"
    preserveAspectRatio="xMaxYMid slice"
    aria-hidden="true"
    focusable="false"
  >
    ${SEAMS.map(
      ([from, to, ring]) =>
        html`<path
          class="seam"
          style="--ring:${ring}"
          data-from="${from}"
          data-to="${to}"
          d="${seamPath(NODES[from], NODES[to])}"
          pathLength="1"
        />`,
    )}
    ${tags.slice(0, SPOTS.length).map(
      (text, i) =>
        html`<g transform="translate(${SPOTS[i].x} ${SPOTS[i].y})"
          ><g class="tag" style="--n:${i}">
            <path d="${tagShape(text)}" />
            <text x="${PAD + 6}" y="17.5">${text}</text>
          </g></g
        >`,
    )}
  </svg>`

/**
 * Lets the junctions drift slowly (a few units on two sine waves each) while the hero is on
 * screen. Returns a stop function.
 * @param {SVGSVGElement} svg
 */
export const drift = (svg) => {
  const seams = /** @type {SVGPathElement[]} */ ([...svg.querySelectorAll('.seam')])
  const phase = Object.fromEntries(Object.keys(NODES).map((id, i) => [id, i * 1.7]))
  let frame = 0
  let visible = false

  /** @param {NodeId} id @param {number} t */
  const at = (id, t) => {
    const n = NODES[id]
    if (n.fixed) return n
    const p = phase[id]
    return { x: n.x + Math.sin(t * 0.21 + p) * 14, y: n.y + Math.cos(t * 0.17 + p * 1.3) * 10 }
  }

  const draw = (/** @type {number} */ now) => {
    const t = now / 1000
    for (const seam of seams) {
      const from = /** @type {NodeId} */ (seam.dataset['from'])
      const to = /** @type {NodeId} */ (seam.dataset['to'])
      seam.setAttribute('d', seamPath(at(from, t), at(to, t)))
    }
    frame = visible ? requestAnimationFrame(draw) : 0
  }

  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !frame) frame = requestAnimationFrame(draw)
  })
  viewport.observe(svg)
  return () => {
    cancelAnimationFrame(frame)
    viewport.disconnect()
  }
}
