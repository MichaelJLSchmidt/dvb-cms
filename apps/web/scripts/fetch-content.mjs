/**
 * Build step: pulls published content from the Payload REST API and writes
 *   src/content/content.json   – everything the site renders
 * CMS_URL: the CMS to read from (repo variable in GitHub Actions).
 * If the CMS can't be reached or CMS_URL is unset, the committed snapshot is used.
 * SITE_URL: public base URL for canonical links and Google for Jobs.
 */
import { readFileSync, writeFileSync } from 'node:fs'

const CMS_URL = (process.env.CMS_URL || '').replace(/\/$/, '')
const SITE_URL = (process.env.SITE_URL || 'https://michaeljlschmidt.github.io/dvb-cms').replace(/\/$/, '')
const OUT = new URL('../src/content/content.json', import.meta.url)
const LOCALES = ['de', 'fr']

const get = async (path) => {
  const res = await fetch(`${CMS_URL}/api/${path}`)
  if (!res.ok) throw new Error(`${res.status} ${path}`)
  return res.json()
}

/** Payload's Lexical HTML carries empty attributes and a wrapper; keep plain semantic HTML. */
const cleanHtml = (html) =>
  (html || '')
    .replace(/^<div class="payload-richtext">|<\/div>$/g, '')
    .replace(/\s+(class|style)=""/g, '')
    .replace(/\s+value="\d+"/g, '')
    .replace(/<li\s+>/g, '<li>')
    .replace(/\s*\n\s*/g, ' ')
    .trim()

const abs = (url) => (url && url.startsWith('/') ? CMS_URL + url : url) || null
/** A download (files collection): what the «Downloads» block lists. */
const file = (f) => ({
  url: abs(f.url),
  title: f.title || f.filename,
  description: f.description || null,
  filename: f.filename,
  size: f.filesize ?? null,
  type: (f.filename?.split('.').pop() || '').toUpperCase(),
})
const image = (m) =>
  m && typeof m === 'object'
    ? {
        url: abs(m.sizes?.card?.url || m.url),
        wide: abs(m.sizes?.wide?.url || m.url),
        alt: m.alt || '',
        width: m.width,
        height: m.height,
      }
    : null

/** Applies cleanHtml to every *Html field and image() to every upload, recursively. */
const normalize = (value) => {
  if (Array.isArray(value)) return value.map(normalize)
  if (!value || typeof value !== 'object') return value
  if (value.mimeType && value.filename) return value.mimeType.startsWith('image/') ? image(value) : file(value)
  return Object.fromEntries(
    Object.entries(value)
      .filter(([k]) => !['createdAt', 'updatedAt', '_status', 'translateToFrench', 'wordFile', 'emails', 'template', 'confirmationMessage', 'redirect'].includes(k))
      .map(([k, v]) => [k, k.endsWith('Html') ? cleanHtml(v) : normalize(v)]),
  )
}

const branchRef = (b) => (b && typeof b === 'object' ? { id: b.id, key: b.key, title: b.title } : null)

const fetchLocale = async (locale) => {
  const q = `locale=${locale}&fallback-locale=de&limit=500`
  const now = new Date().toISOString()
  // Team dates are whole days: someone «online ab» today shows up, someone «offline ab» today is gone.
  const endOfToday = `${now.slice(0, 10)}T23:59:59.999Z`
  const teamWhere = [
    `where[and][0][onlineFrom][less_than_equal]=${endOfToday}`,
    `where[and][1][or][0][onlineUntil][exists]=false`,
    `where[and][1][or][1][onlineUntil][greater_than]=${endOfToday}`,
  ].join('&')
  const [pages, posts, jobs, team, branches, site] = await Promise.all([
    get(`pages?${q}&depth=2&where[_status][equals]=published`),
    get(`posts?${q}&depth=2&sort=-date&where[_status][equals]=published`),
    get(
      `jobs?${q}&depth=1&sort=-createdAt&where[_status][equals]=published&where[or][0][expiresAt][exists]=false&where[or][1][expiresAt][greater_than]=${now}`,
    ),
    get(`team-members?${q}&depth=1&sort=name&${teamWhere}`),
    get(`branches?${q}&depth=0&sort=order`),
    get(`globals/site?locale=${locale}&fallback-locale=de&depth=0`),
  ])
  return {
    site: normalize({
      claim: site.claim,
      contact: site.contact,
      benefits: (site.benefits || []).map((b) => b.text),
      social: site.social || [],
    }),
    branches: branches.docs.map((b) => ({ id: b.id, key: b.key, title: b.title })),
    pages: pages.docs.map((p) =>
      normalize({
        id: p.id,
        title: p.title,
        path: p.path || '',
        showInNav: !!p.showInNav,
        navOrder: p.navOrder ?? 10,
        navHighlight: !!p.navHighlight,
        showInFooter: !!p.showInFooter,
        parent: (typeof p.parent === 'object' ? p.parent?.id : p.parent) ?? null,
        meta: {
          title: p.meta?.title || null,
          description: p.meta?.description || null,
          image: image(p.meta?.image),
        },
        layout: p.layout || [],
      }),
    ),
    posts: posts.docs.map((p) =>
      normalize({
        id: p.id,
        title: p.title,
        slug: p.slug,
        category: p.category,
        date: p.date,
        customer: p.customer || null,
        excerpt: p.excerpt || null,
        image: image(p.image),
        meta: {
          title: p.meta?.title || null,
          description: p.meta?.description || null,
          image: image(p.meta?.image),
        },
        layout: p.layout || [],
      }),
    ),
    jobs: jobs.docs.map((j) =>
      normalize({
        id: j.id,
        title: j.title,
        slug: j.slug,
        teaser: j.teaser || null,
        branch: branchRef(j.branch),
        employmentType: j.employmentType,
        workloadMin: j.workloadMin ?? null,
        workloadMax: j.workloadMax ?? null,
        location: j.location || 'Bern',
        start: j.start || null,
        applyUrl: j.applyUrl,
        expiresAt: j.expiresAt || null,
        publishedAt: j.createdAt,
        introHtml: j.introHtml,
        tasksHtml: j.tasksHtml,
        profileHtml: j.profileHtml,
        offerHtml: j.offerHtml,
        contact:
          j.contact && typeof j.contact === 'object'
            ? { name: j.contact.name, function: j.contact.function, email: j.contact.email || null }
            : null,
        shareImage: image(j.shareImage),
      }),
    ),
    team: team.docs.map((m) => ({
      id: m.id,
      name: m.name,
      function: m.function,
      branch: branchRef(m.branch)?.key ?? null,
      photo: image(m.photo),
    })),
  }
}

const snapshot = () => JSON.parse(readFileSync(OUT, 'utf8'))

let content
try {
  if (!CMS_URL) throw new Error('CMS_URL not set')
  const locales = {}
  for (const l of LOCALES) locales[l] = await fetchLocale(l)
  content = { generatedAt: new Date().toISOString(), source: CMS_URL, locales }
  console.log(
    `Content from ${CMS_URL}: ${LOCALES.map((l) => `${l} ${locales[l].pages.length} pages / ${locales[l].posts.length} posts / ${locales[l].jobs.length} jobs`).join(', ')}`,
  )
} catch (error) {
  content = snapshot()
  console.warn(
    `CMS not reachable (${error.message}): using the committed snapshot from ${content.generatedAt}`,
  )
}
writeFileSync(OUT, JSON.stringify({ ...content, siteUrl: SITE_URL }, null, 1))
