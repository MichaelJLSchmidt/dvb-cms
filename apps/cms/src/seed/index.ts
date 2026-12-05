/**
 * Fills an empty database with the crawled jobs, the dummy team and starter pages.
 * Idempotent: does nothing when branches already exist. Run with `npm run seed`.
 */
import { existsSync, readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { marked } from 'marked'
import { getPayload, type Payload } from 'payload'
import config from '../payload.config'
import { htmlToLexical, splitJobHtml } from '../lib/jobDocument'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const CONTENT = path.resolve(dirname, '../../../../content')
const readJson = <T>(file: string): T => JSON.parse(readFileSync(path.join(CONTENT, file), 'utf8')) as T

type CrawledJob = { title: string; department: string; teaser: string; url: string; external: boolean; file: string }
type DummyMember = { name: string; function: string; branch: string; image: string | null }

const BRANCHES = [
  { key: 'digital-consulting', de: 'Digital Consulting', fr: 'Conseil numérique', order: 1 },
  { key: 'software', de: 'Software', fr: 'Logiciels', order: 2 },
  { key: 'it-services', de: 'IT-Services', fr: 'Services IT', order: 3 },
  { key: 'hr-finance', de: 'HR & Finance', fr: 'RH & Finances', order: 4 },
]
const DEPARTMENT_TO_BRANCH: Record<string, string> = {
  Softwareentwicklung: 'software',
  'IT-Services': 'it-services',
  Digitalisierungsberatung: 'digital-consulting',
  Lehrstellen: 'software',
}
const GLOSSARY = ['DV Bern', 'Digital Value', 'kiBon', 'Abacus', 'Citrix', 'Microsoft', 'DevOps', 'Java', 'Workplace', 'Service Desk']
const BENEFITS = [
  'Homeoffice und flexible Arbeitszeiten',
  'Freie Wahl: Windows, Linux oder Mac',
  'Weiterbildung, die wir mittragen',
  'Moderne Büros mitten in Bern',
  'Great Place to Work® zertifiziert',
]

const html = (markdown: string) => marked.parse(markdown, { async: false }) as string
const stripFrontmatter = (md: string) => md.replace(/^---[\s\S]*?\n---\n/, '')

const uploadImage = async (payload: Payload, url: string, alt: string): Promise<number | undefined> => {
  try {
    const res = await fetch(url)
    if (!res.ok) return undefined
    const data = Buffer.from(await res.arrayBuffer())
    const name = `${alt.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`
    const doc = await payload.create({
      collection: 'media',
      data: { alt },
      file: { data, mimetype: res.headers.get('content-type') ?? 'image/jpeg', name, size: data.length },
    })
    return doc.id
  } catch {
    return undefined // offline or blocked: the site shows the placeholder instead
  }
}

const seed = async (payload: Payload) => {
  const existing = await payload.count({ collection: 'branches' })
  if (existing.totalDocs > 0) {
    payload.logger.info('Seed skipped: database already has content.')
    return
  }
  const ctx = { skipRebuild: true, skipTranslate: true }

  // Branches
  const branchIds: Record<string, number> = {}
  for (const b of BRANCHES) {
    const doc = await payload.create({ collection: 'branches', data: { title: b.de, key: b.key, order: b.order }, context: ctx })
    await payload.update({ collection: 'branches', id: doc.id, locale: 'fr', data: { title: b.fr }, context: ctx })
    branchIds[b.key] = doc.id
  }

  await payload.updateGlobal({ slug: 'glossary', data: { terms: GLOSSARY.map((term) => ({ term })) }, context: ctx })
  await payload.updateGlobal({
    slug: 'site',
    context: ctx,
    data: {
      claim: 'People. Passion. Digital value for a new tomorrow.',
      contact: {
        address: 'DV Bern AG\nNussbaumstrasse 21\n3006 Bern',
        phone: '+41 31 378 24 24',
        email: 'info@dvbern.ch',
        supportPhone: '+41 31 378 24 26',
        supportUrl: 'https://www.dvbern.ch/de/support',
      },
      benefits: BENEFITS.map((text) => ({ text })),
      social: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/dv-bern-ag' }],
    },
  })

  // Team (dummy people)
  const team = readJson<{ members: DummyMember[] }>('team/team.json').members
  let hrContact: number | undefined
  for (const m of team) {
    const photo = m.image ? await uploadImage(payload, m.image, `Porträt ${m.name}`) : undefined
    const doc = await payload.create({
      collection: 'team-members',
      data: { name: m.name, function: m.function, branch: branchIds[m.branch], photo, onlineFrom: new Date().toISOString() },
      context: ctx,
    })
    if (m.branch === 'hr-finance' && /hr|personal|recruit/i.test(m.function)) hrContact ??= doc.id
  }

  // Jobs, published as on dvbern.ch today
  for (const job of readJson<CrawledJob[]>('jobs/jobs.json')) {
    const file = path.join(CONTENT, job.file)
    if (!existsSync(file)) continue
    const sections = await splitJobHtml(html(stripFrontmatter(readFileSync(file, 'utf8'))))
    const lexical = async (part: string) => (part ? await htmlToLexical(part, payload.config) : undefined)
    await payload.create({
      collection: 'jobs',
      context: ctx,
      data: {
        _status: 'published',
        title: job.title,
        branch: branchIds[DEPARTMENT_TO_BRANCH[job.department] ?? 'software'],
        employmentType: job.department === 'Lehrstellen' ? 'lehrstelle' : 'festanstellung',
        workloadMin: sections.workloadMin,
        workloadMax: sections.workloadMax,
        location: 'Bern',
        start: 'nach Vereinbarung',
        teaser: job.teaser ? job.teaser.slice(0, 400) : undefined,
        intro: await lexical(sections.intro),
        tasks: await lexical(sections.tasks),
        profile: await lexical(sections.profile),
        offer: await lexical(sections.offer),
        applyUrl: job.external ? job.url : 'https://app.jobportal.abaservices.ch/',
        contact: hrContact,
      },
    })
  }

  // Starter pages (marketing builds the rest in the admin)
  const pages = [
    {
      title: 'Startseite',
      path: '',
      layout: [
        {
          blockType: 'hero',
          eyebrow: 'DV Bern',
          heading: 'Digital Value für ein neues Morgen.',
          lead: 'Seit über 50 Jahren verbinden wir Menschen, Leidenschaft und Technologie: Digital Consulting, Softwareentwicklung und IT-Services aus Bern.',
          primary: { label: 'Offene Stellen', href: '/de/karriere/jobs' },
          secondary: { label: 'Kontakt', href: '/de/kontakt' },
          variant: 'dawn',
        },
        {
          blockType: 'stats',
          items: [
            { value: '50+', label: 'Jahre Erfahrung' },
            { value: '300+', label: 'Mitarbeitende' },
            { value: '3', label: 'Geschäftsbereiche' },
          ],
        },
        {
          blockType: 'cardGrid',
          heading: 'Was wir tun',
          cards: [
            { title: 'Digital Consulting', text: 'Strategie, Digitalisierung, digitale Transformation und KI.' },
            { title: 'Softwareentwicklung', text: 'Von der Idee zur Software. Agil und mit Blick in die Zukunft.' },
            { title: 'IT-Services', text: 'Workplace, Cloud, Onsite-Support, Security und Kommunikation.' },
          ],
        },
        { blockType: 'jobTeaser', heading: 'Gestalte mit uns das Morgen', text: 'Wir suchen Menschen mit Leidenschaft.', link: { label: 'Alle Stellen', href: '/de/karriere/jobs' } },
      ],
    },
    {
      title: 'Karriere',
      path: 'karriere',
      showInNav: true,
      navOrder: 50,
      layout: [
        {
          blockType: 'hero',
          eyebrow: 'Karriere',
          heading: 'Was morgen digital möglich ist, gestalten wir heute. Gemeinsam mit dir.',
          lead: 'Technologie verändert die Welt. Wir gestalten diesen Wandel mit, und vielleicht schon bald gemeinsam mit dir.',
          primary: { label: 'Offene Stellen', href: '/de/karriere/jobs' },
          variant: 'dawn',
        },
        { blockType: 'jobList', heading: 'Offene Stellen', anchor: 'stellen' },
        { blockType: 'cta', heading: 'Keine passende Stelle?', text: 'Schick uns deine Spontanbewerbung.', link: { label: 'Kontakt aufnehmen', href: '/de/kontakt' } },
      ],
    },
    {
      title: 'Offene Stellen',
      path: 'karriere/jobs',
      layout: [{ blockType: 'jobList', heading: 'Offene Stellen' }],
    },
    {
      title: 'Team',
      path: 'ueber-uns/team',
      showInNav: true,
      navOrder: 60,
      layout: [
        { blockType: 'hero', eyebrow: 'Über uns', heading: 'Die Menschen hinter Digital Value.', variant: 'paper' },
        { blockType: 'teamGrid', showFilter: true },
      ],
    },
    {
      title: 'Kontakt',
      path: 'kontakt',
      showInNav: true,
      navOrder: 90,
      layout: [{ blockType: 'contact', heading: 'Sprechen wir miteinander.', text: 'Wir freuen uns auf deine Nachricht.' }],
    },
  ]
  const FRENCH: Record<string, { title: string; path: string }> = {
    '': { title: 'Accueil', path: '' },
    karriere: { title: 'Carrière', path: 'carriere' },
    'karriere/jobs': { title: 'Postes vacants', path: 'carriere/postes-vacants' },
    'ueber-uns/team': { title: 'Équipe', path: 'a-propos/equipe' },
    kontakt: { title: 'Contact', path: 'contact' },
  }
  for (const page of pages) {
    const doc = await payload.create({ collection: 'pages', context: ctx, data: { ...page, _status: 'published' } as never })
    const fr = FRENCH[page.path]
    // French starts as a copy of the German blocks (same rows), ready for DeepL or manual translation
    if (fr) {
      await payload.update({ collection: 'pages', id: doc.id, locale: 'fr', context: ctx, data: { ...fr, layout: doc.layout, _status: 'published' } })
    }
  }
  payload.logger.info(`Seed done: ${team.length} team members, jobs and ${pages.length} pages.`)
}

/** Adds the dummy portraits if no image exists yet (e.g. when uploads failed on the first deploy). */
const seedPhotos = async (payload: Payload) => {
  if ((await payload.count({ collection: 'media' })).totalDocs > 0) return
  const team = readJson<{ members: DummyMember[] }>('team/team.json').members
  for (const m of team.filter((t) => t.image)) {
    const { docs } = await payload.find({ collection: 'team-members', where: { name: { equals: m.name } }, limit: 1, depth: 0 })
    if (!docs[0] || docs[0].photo) continue
    const photo = await uploadImage(payload, m.image!, `Porträt ${m.name}`)
    if (photo) await payload.update({ collection: 'team-members', id: docs[0].id, data: { photo }, context: { skipRebuild: true } })
  }
}

const payload = await getPayload({ config })
await seed(payload)
  .then(() => seedPhotos(payload))
  .catch((error) => {
    console.error(JSON.stringify(error?.data ?? error?.message ?? error, null, 2))
    process.exit(1)
  })
process.exit(0)
