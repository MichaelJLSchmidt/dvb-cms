// @ts-check
import { attrs, html, reveal } from '../lib/html.js'
import { t } from '../lib/i18n.js'
import { DvElement, define } from './dv-element.js'
import { sectionTitle } from './parts.js'

/**
 * Where a video link plays: YouTube (privacy-enhanced domain), Vimeo, or a plain video file.
 * @param {string} url
 * @returns {{ kind: 'iframe', src: string, host: string } | { kind: 'file', src: string, host: string } | null}
 */
export const videoSource = (url) => {
  const yt = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/.exec(url)
  if (yt) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`, host: 'YouTube' }
  const vimeo = /vimeo\.com\/(?:video\/)?(\d+)/.exec(url)
  if (vimeo) return { kind: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1`, host: 'Vimeo' }
  if (/\.(mp4|webm)(\?|$)/i.test(url)) return { kind: 'file', src: url, host: new URL(url, 'https://x').host }
  return null
}

/**
 * A video that loads only when someone presses play: until then no request goes to YouTube or
 * Vimeo (no cookies, nothing loaded in vain). Shows the poster or the amber light until then.
 */
export class DvVideo extends DvElement {
  static tag = 'dv-video'

  /** @param {Record<string, any>} props @param {import('./dv-element.js').RenderContext} ctx */
  static render({ heading, url, poster, caption }, { locale }) {
    const source = url ? videoSource(url) : null
    if (!source) return ''
    const s = t(locale)
    return html`<div class="wrap">
      ${heading && html`<div class="head">${sectionTitle({ heading })}</div>`}
      <figure ${reveal()}>
        <div class="frame">
          ${poster && html`<img${attrs({ src: poster.wide, alt: '', loading: 'lazy', decoding: 'async' })} />`}
          <button type="button" class="play"${attrs({ 'data-src': source.src, 'data-kind': source.kind })}>
            <span class="icon" aria-hidden="true"></span>
            <span class="visually-hidden">${s.playVideo}${heading ? `: ${heading}` : ''}</span>
          </button>
          <p class="note">${s.videoNote.replace('{host}', source.host)}</p>
        </div>
        ${caption && html`<figcaption>${caption}</figcaption>`}
      </figure>
    </div>`
  }

  connected() {
    const play = this.querySelector('.play')
    play?.addEventListener('click', () => {
      const frame = play.parentElement
      if (!(play instanceof HTMLElement) || !frame) return
      const { src = '', kind } = play.dataset
      const player = document.createElement(kind === 'file' ? 'video' : 'iframe')
      player.setAttribute('src', src)
      if (player instanceof HTMLVideoElement) Object.assign(player, { controls: true, autoplay: true, playsInline: true })
      else {
        player.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture')
        player.setAttribute('allowfullscreen', '')
        player.setAttribute('title', play.textContent?.trim() ?? '')
      }
      frame.replaceChildren(player)
      player.focus()
    })
  }
}

define(DvVideo)
