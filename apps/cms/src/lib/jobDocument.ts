import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import mammoth from 'mammoth'
import type { SanitizedConfig } from 'payload'

/** jsdom is heavy: load it only when a Word file is actually imported, not on every admin request. */
const loadJsdom = () => import('jsdom')

/** Word → HTML. Maps the DV Bern template styles to headings and drops images (logos, decoration). */
export const docxToHtml = async (buffer: Buffer): Promise<string> => {
  const { value } = await mammoth.convertToHtml(
    { buffer },
    {
      styleMap: [
        "p[style-name='Titel_Head'] => h1:fresh",
        "p[style-name='Titel1'] => h2:fresh",
        "p[style-name='Titel'] => h1:fresh",
        "p[style-name='Title'] => h1:fresh",
        "p[style-name='Überschrift 1'] => h2:fresh",
        "p[style-name='Überschrift 2'] => h3:fresh",
      ],
      convertImage: mammoth.images.imgElement(async () => ({ src: '' })),
    },
  )
  return value.replace(/<img[^>]*>/g, '')
}

export type JobSections = {
  title?: string
  workloadMin?: number
  workloadMax?: number
  start?: string
  applyUrl?: string
  teaser?: string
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
/** Headings that are decoration or call to action, not content for the job page. */
const IGNORED = /kontakt|fragen\?|interesse|bewirb|bewerb|wir suchen|freuen uns|wir beraten|wir entwickeln|wir betreuen/i
/** Paragraphs that the page replaces with its own contact box and «Jetzt bewerben» button. */
const BOILERPLATE = /hast du fragen|bewirb dich|online-formular|wende dich an/i
/** «per sofort oder nach Vereinbarung eine:n», «Per Januar 2027 oder nach Vereinbarung ein:e» */
const START = /^((?:per|ab)\s.+?)(?:\s+(?:eine?:?n?|ein:e))?\s*$/i
/** A job title usually carries the workload or a gendered ending. */
const LOOKS_LIKE_TITLE = /\d{2,3}\s*%|:in\b|\/in\b|\(m\/w|\(w\/m|lehrstelle|praktikum/i

const clean = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim()

/** A Word heading is either a real heading or a short paragraph that is bold throughout. */
const headingText = (el: Element): string | null => {
  const text = clean(el.textContent).replace(/:$/, '')
  if (/^H[1-6]$/.test(el.tagName)) return text || null
  if (el.tagName !== 'P') return null
  const bold = clean([...el.querySelectorAll('strong, b')].map((b) => b.textContent ?? '').join(''))
  return text && text.length < 120 && bold.replace(/:$/, '') === text ? text : null
}

export const parseWorkload = (text: string): { workloadMin?: number; workloadMax?: number } => {
  const range = text.match(/(\d{2,3})\s*[-–]\s*(\d{2,3})\s*%/)
  if (range) return { workloadMin: Number(range[1]), workloadMax: Number(range[2]) }
  const single = text.match(/(\d{2,3})\s*%/)
  return single ? { workloadMin: Number(single[1]), workloadMax: Number(single[1]) } : {}
}

const isEmpty = (el: Element) => !clean(el.textContent)

/**
 * Splits a job ad (from Word or Markdown) into title, facts and sections.
 * Title: a heading that looks like a job title, else the first H1, else the first non-decorative heading.
 * Sections start at headings like «Deine Aufgaben», «Wir wünschen uns von dir», «Wir bieten».
 */
export const splitJobHtml = async (html: string): Promise<JobSections> => {
  const { JSDOM } = await loadJsdom()
  const { document } = new JSDOM(`<body>${html}</body>`).window
  document.querySelectorAll('img').forEach((img) => img.remove())
  document.querySelectorAll('a[id]:not([href])').forEach((a) => a.replaceWith(...a.childNodes)) // Word bookmarks
  const elements = [...document.body.children].filter((el) => !isEmpty(el))

  const headings = elements.filter((el) => headingText(el))
  const titleEl =
    headings.find((el) => LOOKS_LIKE_TITLE.test(headingText(el)!)) ??
    headings.find((el) => el.tagName === 'H1') ??
    headings.find((el) => !IGNORED.test(headingText(el)!))

  const result: JobSections = { title: titleEl ? headingText(titleEl)! : undefined, intro: '', tasks: '', profile: '', offer: '' }

  // Apply link: the «Online-Formular» link to Abacus, wherever it is.
  const apply = [...document.querySelectorAll('a[href]')].find((a) =>
    /abacus|jobform|jobportal|bewerb/i.test(`${a.getAttribute('href')} ${a.textContent}`),
  )
  if (apply) result.applyUrl = apply.getAttribute('href')!

  let current: Section | null = titleEl ? null : 'intro'
  for (const el of elements) {
    if (el === titleEl) {
      current = 'intro'
      continue
    }
    const text = clean(el.textContent)
    const heading = headingText(el)
    if (heading) {
      const match = SECTION_PATTERNS.find(([, re]) => re.test(heading))
      if (match) current = match[0]
      else if (IGNORED.test(heading)) current = null
      else if (current) result[current] += `<h3>${heading}</h3>`
      continue
    }
    const start = !result.start && text.length < 80 ? text.match(START) : null
    if (start) {
      result.start = start[1]
      continue
    }
    if (!current || BOILERPLATE.test(text)) continue
    result[current] += el.outerHTML
  }

  const firstIntro = new JSDOM(`<body>${result.intro}</body>`).window.document.querySelector('p')
  const teaser = clean(firstIntro?.textContent)
  if (teaser) result.teaser = teaser.length <= 400 ? teaser : `${teaser.slice(0, 397).replace(/\s+\S*$/, '')} …`

  return { ...result, ...parseWorkload(result.title ?? '') }
}

export const htmlToLexical = async (html: string, config: SanitizedConfig) => {
  const { JSDOM } = await loadJsdom()
  const editorConfig = await editorConfigFactory.default({ config })
  return convertHTMLToLexical({ editorConfig, html: html || '<p></p>', JSDOM })
}
