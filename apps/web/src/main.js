// @ts-check
/**
 * Browser entry: registers every dv-* element (each module defines itself) and starts the
 * page-wide motion. The markup is already in the HTML; this only adds behaviour.
 */
import './components/blocks.js'
import './components/dv-site-header.js'
import './components/dv-site-footer.js'
import { reveal, zones } from './lib/motion.js'
import { smoothScroll } from './lib/smooth-scroll.js'

smoothScroll()
reveal()
zones()
