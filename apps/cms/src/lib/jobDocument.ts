import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import type { SanitizedConfig } from 'payload'

/** jsdom is heavy: load it only when a Word file is actually imported, not on every admin request. */
const loadJsdom = () => import('jsdom')

export type JobSections = {
  title?: string
  workloadMin?: number
  workloadMax?: number
  intro: string
  tasks: string
  profile: string
  offer: string
}

type Section = 'intro' | 'tasks' | 'profile' | 'offer'

const SECTION_PATTERNS: [Section, RegExp][] = [
  ['tasks', /aufgaben|deine rolle|was dich erwartet|was du (tust|machst)|tätigkeit|verantwortung/i],
  ['profile', /profil|voraussetzung|anforderung|mitbringst|bringst du mit|wünschen uns|qualifikation|du hast|du bist/i],
  ['offer', /wir bieten|bieten dir|unser angebot|benefits|deine vorteile|warum .*(uns|dv bern)/i],
]
/** Headings whose content is not needed on the job page (contact, call to action, decoration). */
const IGNORED = /kontakt|fragen\?|interesse|bewirb|bewerb|wir suchen|freuen uns/i

/** A Word heading is either a real heading or a short paragraph that is bold throughout. */
const headingText = (el: Element): string | null => {
  const text = el.textContent?.replace(/\s+/g, ' ').trim().replace(/:$/, '') ?? ''
  if (/^H[1-6]$/.test(el.tagName)) return text || null
  if (el.tagName !== 'P') return null
  const bold = [...el.querySelectorAll('strong, b')].map((b) => b.textContent ?? '').join('').trim()
  return text && text.length < 90 && bold.replace(/:$/, '') === text ? text : null
}

export const parseWorkload = (text: string): { workloadMin?: number; workloadMax?: number } => {
  const range = text.match(/(\d{2,3})\s*[-–]\s*(\d{2,3})\s*%/)
  if (range) return { workloadMin: Number(range[1]), workloadMax: Number(range[2]) }
  const single = text.match(/(\d{2,3})\s*%/)
  return single ? { workloadMin: Number(single[1]), workloadMax: Number(single[1]) } : {}
}

const isEmpty = (el: Element) => !el.textContent?.trim() && !el.querySelector('img')

/**
 * Splits the HTML of a job ad (from Word or Markdown) into title and sections by its headings.
 * The title is the first H1, else the first heading. Unknown sub-headings stay in the current section.
 */
export const splitJobHtml = async (html: string): Promise<JobSections> => {
  const { JSDOM } = await loadJsdom()
  const { document } = new JSDOM(`<body>${html}</body>`).window
  document.querySelectorAll('img').forEach((img) => img.closest('p')?.remove() ?? img.remove())
  const elements = [...document.body.children].filter((el) => !isEmpty(el))
  const h1 = elements.find((el) => el.tagName === 'H1')
  const titleEl = h1 ?? elements.find((el) => headingText(el) && !IGNORED.test(headingText(el)!))

  const result: JobSections = { title: titleEl ? headingText(titleEl) ?? undefined : undefined, intro: '', tasks: '', profile: '', offer: '' }
  let current: Section | null = titleEl ? null : 'intro'

  for (const el of elements) {
    if (el === titleEl) {
      current = 'intro'
      continue
    }
    const heading = headingText(el)
    if (heading) {
      const match = SECTION_PATTERNS.find(([, re]) => re.test(heading))
      if (match) current = match[0]
      else if (IGNORED.test(heading)) current = null
      else if (current) result[current] += `<h3>${heading}</h3>`
      continue
    }
    if (!current) continue
    if (current === 'intro' && /bewirb dich|online-formular/i.test(el.textContent ?? '')) continue
    result[current] += el.outerHTML
  }
  return { ...result, ...parseWorkload(result.title ?? '') }
}

export const htmlToLexical = async (html: string, config: SanitizedConfig) => {
  const { JSDOM } = await loadJsdom()
  const editorConfig = await editorConfigFactory.default({ config })
  return convertHTMLToLexical({ editorConfig, html: html || '<p></p>', JSDOM })
}
