// @ts-check
import { html } from '../lib/html.js'
import { prefersReducedMotion } from '../lib/motion.js'
import { DvElement, define } from './dv-element.js'

/**
 * The amber glow: a slowly drifting gradient field rendered by a tiny WebGL shader that leans
 * towards the pointer. Without WebGL, or with reduced motion, the CSS gradient behind the
 * canvas (--glow in tokens.css) is shown instead. Renders at half resolution and only while
 * on screen.
 */
const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

const FRAGMENT = `
precision mediump float;
uniform vec2 res;
uniform float time;
uniform vec2 pointer;
uniform float dark;
uniform float field;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= .5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / res;
  float aspect = res.x / res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = time * .045;

  // domain-warped noise: soft, slowly folding light
  vec2 q = vec2(fbm(p * 1.3 + t), fbm(p * 1.3 - t + 3.1));
  vec2 r = vec2(fbm(p * 1.7 + q * 1.7 + vec2(1.7, 9.2) + t * 1.2), fbm(p * 1.7 + q * 1.7 + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.1 + r * 1.9);

  // rising: the light source sits below the bottom edge and follows the pointer a little
  vec2 source = vec2(.62 + (pointer.x - .5) * .1, -.1 + (pointer.y - .5) * .06);
  vec2 d = (uv - source) * vec2(aspect * .72, 1.18);
  float rising = (1. - smoothstep(0., 1.08, length(d))) * (.5 + .95 * f);
  // field: the light fills the card, cool on the left, burning towards the top right
  float side = uv.x * .95 + uv.y * .22 - .12 + (pointer.x - .5) * .08;
  float spread = side + (f - .5) * .7;
  float heat = clamp(mix(rising, spread, field), 0., 1.);

  vec3 base = mix(mix(vec3(.969, .961, .941), vec3(.937, .918, .914), field), vec3(.047, .086, .118), dark);
  vec3 halo = mix(vec3(1., .922, .812), vec3(.36, .18, .06), dark);
  vec3 col = base;
  col = mix(col, halo, smoothstep(.04, .34, heat));
  col = mix(col, vec3(1., .737, .361), smoothstep(.30, .62, heat));
  col = mix(col, vec3(1., .604, .122), smoothstep(.56, .82, heat));
  col = mix(col, vec3(.949, .384, .18), smoothstep(.80, .99, heat));
  gl_FragColor = vec4(col, 1.);
}`

/**
 * @param {WebGLRenderingContext} gl @param {number} type @param {string} source
 */
const shader = (gl, type, source) => {
  const s = /** @type {WebGLShader} */ (gl.createShader(type))
  gl.shaderSource(s, source)
  gl.compileShader(s)
  return s
}

/** Session key of the picture kept for a kind of glow; pages/document.js uses the same scheme. */
const glowKey = (/** @type {boolean} */ dark, /** @type {boolean} */ field) =>
  `dv-glow-${dark ? 'd' : 'l'}${field ? 'f' : 'r'}`

/**
 * Reads (one argument) or writes a session value; storage may be unavailable.
 * @param {string} key @param {string} [value] @returns {string | null}
 */
const remember = (key, value) => {
  try {
    if (value === undefined) return sessionStorage.getItem(key)
    sessionStorage.setItem(key, value)
  } catch {}
  return null
}

/**
 * Starts the shader on the canvas; returns a stop function, or null without WebGL.
 * @param {HTMLCanvasElement} canvas @param {{ dark: boolean, field: boolean }} look
 */
const startGlow = (canvas, { dark, field }) => {
  const key = glowKey(dark, field)
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
    // keeps the last frame readable, so the page-change snapshot shows the light, not a blank
    preserveDrawingBuffer: true,
  })
  if (!gl) return null
  const program = /** @type {WebGLProgram} */ (gl.createProgram())
  gl.attachShader(program, shader(gl, gl.VERTEX_SHADER, VERTEX))
  gl.attachShader(program, shader(gl, gl.FRAGMENT_SHADER, FRAGMENT))
  gl.bindAttribLocation(program, 0, 'p')
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  // one triangle that covers the whole canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const u = (/** @type {string} */ name) => gl.getUniformLocation(program, name)
  const [uRes, uTime, uPointer] = [u('res'), u('time'), u('pointer')]
  gl.uniform1f(u('dark'), dark ? 1 : 0)
  gl.uniform1f(u('field'), field ? 1 : 0)

  const [px, py] = /** @type {number[]} */ (JSON.parse(remember('dv-pointer') ?? '[0.5,0.5]'))
  const pointer = { x: px, y: py, tx: px, ty: py }
  // one clock for the whole visit, so the light carries on from page to page instead of restarting
  const start = Number(remember('dv-glow-t')) || Date.now() - 20_000 * Math.random()
  remember('dv-glow-t', String(start))
  let frame = 0
  let visible = false

  const resize = () => {
    const scale = Math.min(devicePixelRatio, 2) / 2
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale))
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale))
    gl.viewport(0, 0, canvas.width, canvas.height)
  }

  const draw = (/** @type {number} */ now) => {
    pointer.x += (pointer.tx - pointer.x) * 0.03
    pointer.y += (pointer.ty - pointer.y) * 0.03
    gl.uniform2f(uRes, canvas.width, canvas.height)
    gl.uniform1f(uTime, (performance.timeOrigin + now - start) / 1000)
    gl.uniform2f(uPointer, pointer.x, pointer.y)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    canvas.classList.add('on')
    frame = visible ? requestAnimationFrame(draw) : 0
  }

  const onPointer = (/** @type {PointerEvent} */ e) => {
    pointer.tx = e.clientX / innerWidth
    pointer.ty = 1 - e.clientY / innerHeight
  }

  const sizes = new ResizeObserver(resize)
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !frame) frame = requestAnimationFrame(draw)
  })
  // before the page changes: keep a small picture of the light for the next page to start from
  // (pages/document.js puts it behind its canvas until the shader runs)
  const keep = () => {
    if (!visible) return
    const small = document.createElement('canvas')
    small.width = 160
    small.height = Math.max(1, Math.round((160 * canvas.height) / canvas.width))
    small.getContext('2d')?.drawImage(canvas, 0, 0, small.width, small.height)
    remember(key, small.toDataURL('image/jpeg', 0.85))
    remember('dv-pointer', JSON.stringify([pointer.tx, pointer.ty]))
  }

  sizes.observe(canvas)
  viewport.observe(canvas)
  addEventListener('pointermove', onPointer, { passive: true })
  addEventListener('pageswap', keep)

  return () => {
    cancelAnimationFrame(frame)
    sizes.disconnect()
    viewport.disconnect()
    removeEventListener('pointermove', onPointer)
    removeEventListener('pageswap', keep)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}

/**
 * `tone="dark"` for dark surfaces; `shape="field"` fills the whole surface with light instead of
 * letting it rise from below.
 */
export class DvGlow extends DvElement {
  static tag = 'dv-glow'

  /** @param {{ tone?: string, shape?: string }} props */
  static host({ tone, shape }) {
    return { tone: tone === 'dark' ? 'dark' : null, shape: shape === 'field' ? 'field' : null }
  }

  static render() {
    return html`<canvas aria-hidden="true"></canvas>`
  }

  /** @type {(() => void) | null} */
  #stop = null

  connected() {
    const canvas = this.querySelector('canvas')
    if (canvas && !prefersReducedMotion())
      this.#stop = startGlow(canvas, {
        dark: this.getAttribute('tone') === 'dark',
        field: this.getAttribute('shape') === 'field',
      })
  }

  disconnected() {
    this.#stop?.()
    this.#stop = null
  }
}

define(DvGlow)
