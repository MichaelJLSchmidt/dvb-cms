// @ts-check
import Lenis from 'lenis'
import { prefersReducedMotion } from './motion.js'

/**
 * Smooth wheel scrolling (Lenis, MIT, ~4 KB): the page glides instead of jumping. Touch
 * scrolling stays native, in-page anchors glide to their target below the fixed header,
 * and nothing changes for people who prefer reduced motion.
 */
export const smoothScroll = () => {
  if (prefersReducedMotion()) return null
  return new Lenis({ autoRaf: true, lerp: 0.1, anchors: { offset: -96 } })
}
