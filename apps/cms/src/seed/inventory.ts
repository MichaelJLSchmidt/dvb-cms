/**
 * Content for the blocks and collections added after the content inventory (Dec 2026):
 * contact form, insights (posts) from the crawled dvbern.ch, the insights overview, «Über uns»
 * as a parent page with sub-menu, the legal pages in the footer, and the new blocks on the
 * home and contact pages. Every step runs once and leaves pages that marketing changed alone.
 */
import { readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { marked } from 'marked'
import type { Payload } from 'payload'
import { htmlToLexical } from '../lib/jobDocument'
import { overlay } from './homepage'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const CONTENT = path.resolve(dirname, '../../../../content')
const ctx = { skipTranslate: true, skipRebuild: true }

type Json = Record<string, unknown>
type Row = Json & { id?: string; blockType: string }

const markdown = (file: string) => {
  try {
    return readFileSync(path.join(CONTENT, file), 'utf8').replace(/^---[\s\S]*?\n---\n/, '')
  } catch {
    return ''
  }
}

/** Crawled Markdown → main text: without the H1, icons and layout images. */
const body = (md: string) =>
  md
    .replace(/^# .*$/m, '')
    .replace(/!\[[^\]]*]\((?:\\\)|[^)])*\)/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

const leadParagraph = (md: string) =>
  body(md)
    .split(/\n\n/)
    .find((p) => p && !p.startsWith('#') && !p.startsWith('-') && !p.startsWith('*') && p.length > 40)

const firstParagraph = (md: string) =>
  leadParagraph(md)
    ?.replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
    .replace(/\*\*/g, '')
    .slice(0, 260) ?? ''

/** The article text without its first paragraph, which becomes the post's short text. */
const rest = (md: string) => {
  const lead = leadParagraph(md)
  return lead ? body(md).replace(lead, '') : body(md)
}

const h1 = (md: string) => md.match(/^# (.*)$/m)?.[1]?.replace(/­/g, '').trim()

const lexical = async (payload: Payload, md: string, withoutLead = false) =>
  htmlToLexical(marked.parse(withoutLead ? rest(md) : body(md), { async: false }) as string, payload.config)

/** First photo of a crawled page (not the icons), uploaded to the media library. */
const firstPhoto = async (payload: Payload, md: string, alt: string): Promise<number | undefined> => {
  const src = [...md.matchAll(/!\[[^\]]*]\(((?:\\\)|[^)])+)\)/g)]
    .map((m) => m[1].replace(/\\/g, ''))
    .find((url) => /\.(jpe?g|png|webp)$/i.test(url) && !/Icons|arrow/i.test(url))
  if (!src) return undefined
  try {
    const res = await fetch(src)
    if (!res.ok) return undefined
    const data = Buffer.from(await res.arrayBuffer())
    const name = src.split('/').pop()?.replace(/[^\w.-]+/g, '-') ?? 'bild.jpg'
    const doc = await payload.create({
      collection: 'media',
      data: { alt },
      file: { data, mimetype: res.headers.get('content-type') ?? 'image/jpeg', name, size: data.length },
    })
    return doc.id
  } catch {
    return undefined // offline or blocked: the card shows a line drawing instead
  }
}

const count = async (payload: Payload, collection: 'forms' | 'posts' | 'pages', where: Json = {}) =>
  (await payload.count({ collection, where: where as never })).totalDocs

const findPage = async (payload: Payload, pagePath: string) =>
  (await payload.find({ collection: 'pages', where: { path: { equals: pagePath } }, locale: 'de', depth: 0, limit: 1 })).docs[0]

const POSTS: { file: string; fr?: string; category: 'news' | 'referenz' | 'produkt' | 'fachbeitrag'; slug: string; customer?: string }[] = [
  { file: 'insights__kibon.md', fr: 'insights__kibon.md', category: 'produkt', slug: 'kibon' },
  { file: 'insights__id-2033.md', fr: 'insights__id-2033.md', category: 'news', slug: 'neues-datenschutzgesetz' },
  { file: 'insights__ausgleichskassen.md', fr: 'insights__les-caisses-de-compensation.md', category: 'referenz', slug: 'ausgleichskassen', customer: 'Ausgleichskassen' },
  { file: 'insights__action-contracker.md', fr: 'insights__action-contracker.md', category: 'produkt', slug: 'contracker' },
  { file: 'insights__id-2028.md', fr: 'insights__id-2028.md', category: 'news', slug: 'digitalisierung-im-gesundheitswesen' },
  { file: 'insights__sozialversicherung.md', fr: 'insights__sozialversicherung.md', category: 'referenz', slug: 'sozialversicherung', customer: 'Amt für Sozialversicherungen' },
  { file: 'insights__action-decisionadvisor.md', fr: 'insights__action-decisionadvisor.md', category: 'produkt', slug: 'decisionadvisor' },
  { file: 'insights__lehrabschluss.md', fr: 'insights__apprentis.md', category: 'news', slug: 'gratulation-lernende' },
]

const ensureContactForm = async (payload: Payload) => {
  if (await count(payload, 'forms')) return
  const confirmation = await htmlToLexical('<p>Danke für Ihre Nachricht. Wir melden uns innert zwei Arbeitstagen.</p>', payload.config)
  const form = await payload.create({
    collection: 'forms',
    locale: 'de',
    context: ctx,
    data: {
      title: 'Kontaktformular',
      submitButtonLabel: 'Nachricht senden',
      confirmationType: 'message',
      confirmationMessage: confirmation,
      fields: [
        { blockType: 'text', name: 'name', label: 'Name', required: true, width: 50 },
        { blockType: 'text', name: 'organisation', label: 'Firma oder Verwaltung', width: 50 },
        { blockType: 'email', name: 'email', label: 'E-Mail', required: true, width: 50 },
        { blockType: 'text', name: 'telefon', label: 'Telefon', width: 50 },
        { blockType: 'textarea', name: 'nachricht', label: 'Ihre Nachricht', required: true, width: 100 },
      ],
    } as never,
  })
  const fr = await htmlToLexical('<p>Merci pour votre message. Nous vous répondrons dans les deux jours ouvrables.</p>', payload.config)
  const labels = ['Nom', 'Entreprise ou administration', 'E-mail', 'Téléphone', 'Votre message']
  await payload.update({
    collection: 'forms',
    id: form.id,
    locale: 'fr',
    context: ctx,
    data: {
      title: 'Formulaire de contact',
      submitButtonLabel: 'Envoyer le message',
      confirmationMessage: fr,
      fields: (form.fields ?? []).map((f, i) => ({ ...f, label: labels[i] })),
    } as never,
  })
  payload.logger.info('Contact form created.')
}

const ensurePosts = async (payload: Payload) => {
  if (await count(payload, 'posts')) return
  let created = 0
  const day = 24 * 3600 * 1000
  for (const [i, post] of POSTS.entries()) {
    const de = markdown(`pages/de/${post.file}`)
    if (!de) continue
    const doc = await payload.create({
      collection: 'posts',
      locale: 'de',
      context: ctx,
      data: {
        title: h1(de) ?? post.slug,
        slug: post.slug,
        excerpt: firstParagraph(de),
        image: await firstPhoto(payload, de, h1(de) ?? post.slug),
        category: post.category,
        customer: post.customer,
        date: new Date(Date.UTC(2026, 11, 1) - i * 23 * day).toISOString(),
        layout: [{ blockType: 'text', body: await lexical(payload, de, true) }],
        _status: 'published',
      } as never,
    })
    const fr = post.fr && markdown(`pages/fr/${post.fr}`)
    if (fr) {
      await payload.update({
        collection: 'posts',
        id: doc.id,
        locale: 'fr',
        context: ctx,
        data: {
          title: h1(fr) ?? doc.title,
          slug: post.slug,
          excerpt: firstParagraph(fr),
          layout: [{ ...(doc.layout?.[0] ?? {}), body: await lexical(payload, fr, true) }],
          _status: 'published',
        } as never,
      })
    }
    created++
  }
  payload.logger.info(`${created} insights created.`)
}

/** Creates a page (DE, then FR texts on the same blocks) unless its path exists. */
const ensurePage = async (payload: Payload, de: Json & { path: string; layout: Row[] }, fr: Json & { layout?: Json[] }) => {
  const existing = await findPage(payload, de.path)
  if (existing) return existing
  const doc = await payload.create({ collection: 'pages', locale: 'de', context: ctx, data: { ...de, _status: 'published' } as never })
  // texts overlay the German rows field by field; rich text is replaced as a whole
  const layout = (doc.layout ?? []).map((row, i) => {
    const local = (fr.layout?.[i] ?? {}) as Json
    return { ...(overlay(row, local) as Json), ...('body' in local ? { body: local.body } : {}) }
  })
  await payload.update({ collection: 'pages', id: doc.id, locale: 'fr', context: ctx, data: { ...fr, layout, _status: 'published' } as never })
  payload.logger.info(`Page «${de.path}» created.`)
  return doc
}

const ensurePages = async (payload: Payload) => {
  await ensurePage(
    payload,
    {
      title: 'Insights',
      path: 'insights',
      showInNav: true,
      navOrder: 40,
      layout: [
        { blockType: 'hero', variant: 'paper', eyebrow: 'Insights', heading: 'Neuigkeiten. Projekte. Wissen.', lead: 'Was uns beschäftigt, was wir mit unseren Kundinnen und Kunden umsetzen und was wir dabei lernen.' },
        { blockType: 'posts', limit: 0, showFilter: true },
        { blockType: 'cta', eyebrow: 'Kontakt', heading: 'Ein ähnliches Vorhaben? Reden wir.', link: { label: 'Kontakt aufnehmen', href: '/de/kontakt' } },
      ],
    },
    {
      title: 'Insights',
      path: 'insights',
      layout: [
        { eyebrow: 'Insights', heading: 'Actualités. Projets. Savoir.', lead: 'Ce qui nous occupe, ce que nous réalisons avec nos clientes et clients, et ce que nous en apprenons.' },
        {},
        { eyebrow: 'Contact', heading: 'Un projet similaire ? Parlons-en.', link: { label: 'Nous contacter', href: '/fr/contact' } },
      ],
    },
  )

  // «Über uns» as parent of the team page: the menu gets its first sub-menu
  const about = await ensurePage(
    payload,
    {
      title: 'Über uns',
      path: 'ueber-uns',
      showInNav: true,
      navOrder: 60,
      layout: [
        { blockType: 'hero', variant: 'paper', eyebrow: 'Über uns', heading: 'Das ist DV Bern. Seit 1976 aus Bern.', lead: 'Wir beraten, entwickeln und betreiben: für Verwaltungen, Sozialversicherungen und Unternehmen, die digital vorankommen wollen.' },
        { blockType: 'stats', items: [{ value: '1976', label: 'gegründet in Bern' }, { value: '200+', label: 'Mitarbeitende' }, { value: 'ISO 27001', label: 'zertifizierte IT-Services' }] },
        { blockType: 'cta', eyebrow: 'Team', heading: 'Die Menschen. Hinter Digital Value.', link: { label: 'Zum Team', href: '/de/ueber-uns/team' } },
      ],
    },
    {
      title: 'À propos',
      path: 'a-propos',
      layout: [
        { eyebrow: 'À propos', heading: 'Voici DV Bern. Bernois depuis 1976.', lead: 'Nous conseillons, développons et exploitons : pour les administrations, les assurances sociales et les entreprises qui veulent avancer dans le numérique.' },
        { items: [{ label: 'fondée à Berne' }, { label: 'collaboratrices et collaborateurs' }, { label: 'services IT certifiés' }] },
        { eyebrow: 'Équipe', heading: 'Les personnes. Derrière Digital Value.', link: { label: 'Vers l’équipe', href: '/fr/a-propos/equipe' } },
      ],
    },
  )
  const team = await findPage(payload, 'ueber-uns/team')
  if (team && !team.parent) {
    await payload.update({ collection: 'pages', id: team.id, locale: 'de', context: ctx, data: { parent: about.id } as never })
  }
  const karriere = await findPage(payload, 'karriere')
  const jobs = await findPage(payload, 'karriere/jobs')
  if (karriere && jobs && !jobs.parent) {
    await payload.update({ collection: 'pages', id: jobs.id, locale: 'de', context: ctx, data: { parent: karriere.id, showInNav: true, navOrder: 10 } as never })
  }

  // legal pages, linked in the footer
  for (const [dePath, frPath, deFile, frFile, deTitle, frTitle, order] of [
    ['impressum', 'impressum', 'impressum.md', 'impressum.md', 'Impressum', 'Impressum', 1],
    ['datenschutz', 'protection-des-donnees', 'datenschutz.md', 'protection-des-donnees.md', 'Datenschutz', 'Protection des données', 2],
  ] as const) {
    if (await findPage(payload, dePath)) continue
    await ensurePage(
      payload,
      { title: deTitle, path: dePath, showInFooter: true, navOrder: order, layout: [{ blockType: 'text', heading: deTitle, body: await lexical(payload, markdown(`pages/de/${deFile}`)) }] },
      { title: frTitle, path: frPath, layout: [{ heading: frTitle, body: await lexical(payload, markdown(`pages/fr/${frFile}`)) }] },
    )
  }
}

/** Adds a block to a page (at the end or before its closing block), once. */
const addBlock = async (payload: Payload, pagePath: string, de: Row, fr: Json, where: 'end' | 'beforeLast') => {
  const page = await findPage(payload, pagePath)
  const layout = (page?.layout ?? []) as Row[]
  if (!page || layout.some((b) => b.blockType === de.blockType)) return
  const at = where === 'end' ? layout.length : Math.max(layout.length - 1, 0)
  const updated = await payload.update({
    collection: 'pages',
    id: page.id,
    locale: 'de',
    context: ctx,
    data: { layout: [...layout.slice(0, at), de, ...layout.slice(at)], _status: 'published' } as never,
  })
  const frPage = await payload.findByID({ collection: 'pages', id: page.id, locale: 'fr', fallbackLocale: false, depth: 0 })
  const frLayout = ((frPage.layout ?? []) as Row[]).map((row, i) => (i === at ? { ...row, ...fr } : row))
  await payload.update({ collection: 'pages', id: updated.id, locale: 'fr', context: ctx, data: { layout: frLayout, _status: 'published' } as never })
  payload.logger.info(`«${de.blockType}» added to /${pagePath}.`)
}

export const ensureInventory = async (payload: Payload) => {
  await ensureContactForm(payload)
  await ensurePosts(payload)
  await ensurePages(payload)
  const form = (await payload.find({ collection: 'forms', limit: 1, depth: 0 })).docs[0]
  if (form) {
    await addBlock(
      payload,
      'kontakt',
      { blockType: 'form', eyebrow: 'Schreiben Sie uns', heading: 'Ihre Nachricht. Unsere Antwort.', form: form.id, anchor: 'formular' },
      { eyebrow: 'Écrivez-nous', heading: 'Votre message. Notre réponse.' },
      'end',
    )
  }
  await addBlock(
    payload,
    '',
    {
      blockType: 'posts',
      eyebrow: 'Insights',
      heading: 'Aus unseren Projekten. Und was uns beschäftigt.',
      limit: 3,
      link: { label: 'Alle Insights', href: '/de/insights' },
    },
    { eyebrow: 'Insights', heading: 'Nos projets. Et ce qui nous occupe.', link: { label: 'Tous les insights', href: '/fr/insights' } },
    'beforeLast',
  )
}
