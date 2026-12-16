// @ts-check
import { html } from '../lib/html.js'
import { DvElement, define } from './dv-element.js'

/**
 * Line drawings, drawn and animated in code (no image files). Each stands for one idea:
 * rings = advice that grows outwards, bars = code, nodes = infrastructure, wave = the pulse
 * («am Puls der Zeit»), steps = building up. Amber marks the one moving part.
 * Strokes draw themselves in when the drawing scrolls into view; then a slow loop runs.
 */
const ARTS = {
  rings: () =>
    html` ${[18, 36, 54, 72].map((r) => html`<circle class="d" cx="120" cy="80" r="${r}" pathLength="1" />`)}
      <circle class="pulse" cx="120" cy="80" r="18" />
      <g class="orbit"><circle class="a dot" cx="174" cy="80" r="4.5" /></g>
      <circle class="a hub" cx="120" cy="80" r="3" />`,

  bars: () =>
    html` ${[
        [40, 150],
        [56, 190],
        [56, 120],
        [72, 176],
        [72, 140],
        [56, 200],
        [40, 96],
      ].map(
        ([x, end], i) =>
          html`<line
            class="d bar${i === 3 ? ' a' : ''}"
            style="--i:${i}"
            x1="${x}"
            y1="${32 + i * 16}"
            x2="${end}"
            y2="${32 + i * 16}"
            pathLength="1"
          />`,
      )}
      <rect class="caret a" x="${178}" y="${26 + 3 * 16}" width="2" height="12" />`,

  nodes: () => {
    const xs = [48, 96, 144, 192]
    const ys = [40, 80, 120]
    return html` ${ys.map((y) => html`<line class="d faint" x1="48" y1="${y}" x2="192" y2="${y}" pathLength="1" />`)}
      ${xs.map((x) => html`<line class="d faint" x1="${x}" y1="40" x2="${x}" y2="120" pathLength="1" />`)}
      <path class="trace a" d="M48 120 V80 H96 V40 H144 V80 H192 V120" pathLength="1" />
      ${ys.flatMap((y, row) => xs.map((x, col) => html`<circle class="node" style="--i:${row * 4 + col}" cx="${x}" cy="${y}" r="4" />`))}`
  },

  wave: () =>
    html` <line class="d faint" x1="16" y1="80" x2="224" y2="80" pathLength="1" />
      <path class="d" d="M16 80 H84 L94 80 L102 52 L114 116 L124 30 L134 98 L142 80 H224" pathLength="1" />
      <path
        class="trace a"
        d="M16 80 H84 L94 80 L102 52 L114 116 L124 30 L134 98 L142 80 H224"
        pathLength="1"
      />`,

  steps: () =>
    html` ${[
        [52, 112],
        [96, 112],
        [140, 112],
        [74, 82],
        [118, 82],
      ].map(
        ([x, y]) => html`<rect class="d" x="${x}" y="${y}" width="44" height="30" rx="3" pathLength="1" />`,
      )}
      <rect class="a block" x="96" y="52" width="44" height="30" rx="3" />
      <line class="d faint" x1="24" y1="142" x2="216" y2="142" pathLength="1" />`,
}

/** @typedef {keyof typeof ARTS} ArtKind */
export const ART_KINDS = /** @type {ArtKind[]} */ (Object.keys(ARTS))

/** @param {string | null | undefined} kind @returns {kind is ArtKind} */
export const isArt = (kind) => !!kind && kind in ARTS

export class DvLineArt extends DvElement {
  static tag = 'dv-line-art'

  /** @param {{ kind?: string }} props */
  static host({ kind }) {
    return { kind }
  }

  /** @param {{ kind?: string }} props */
  static render({ kind }) {
    if (!isArt(kind)) return ''
    return html`<svg viewBox="0 0 240 160" aria-hidden="true" focusable="false" data-reveal>
      ${ARTS[kind]()}
    </svg>`
  }
}

define(DvLineArt)
