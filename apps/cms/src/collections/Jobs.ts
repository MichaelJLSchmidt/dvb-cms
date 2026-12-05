import type { CollectionBeforeValidateHook, CollectionConfig, Field, PayloadRequest } from 'payload'
import { lexicalHTMLField } from '@payloadcms/richtext-lexical'
import { editableBy, hiddenUnless, publishedOrLoggedIn } from '../access'
import { slugField, slugify } from '../fields/slug'
import { rebuildOnDelete, rebuildOnPublish } from '../hooks/triggerRebuild'
import { translateCheckbox, translateToFrench } from '../hooks/translateToFrench'
import { docxToHtml, htmlToLexical, splitJobHtml } from '../lib/jobDocument'
import { localeSwitcherField } from '../fields/localeSwitcher'

const SECTIONS = [
  { name: 'intro', label: 'Einleitung' },
  { name: 'tasks', label: 'Deine Aufgaben' },
  { name: 'profile', label: 'Dein Profil' },
  { name: 'offer', label: 'Wir bieten' },
] as const

const sectionFields: Field[] = SECTIONS.flatMap(({ name, label }) => [
  { name, label, type: 'richText', localized: true } satisfies Field,
  lexicalHTMLField({ htmlFieldName: `${name}Html`, lexicalFieldName: name }),
])

/** Converts the Word file freshly from storage when it has a public URL (Vercel Blob), else uses the HTML stored on upload. */
const loadWordHtml = async (fileId: number | string, req: PayloadRequest): Promise<string | undefined> => {
  const file = await req.payload.findByID({ collection: 'documents', id: fileId, depth: 0, req })
  if (file?.url?.startsWith('http')) {
    try {
      const res = await fetch(file.url)
      if (res.ok) return await docxToHtml(Buffer.from(await res.arrayBuffer()))
    } catch (err) {
      req.payload.logger.warn({ err, msg: 'Word-Datei konnte nicht geladen werden' })
    }
  }
  return file?.html || undefined
}

/**
 * Fills the job from an attached Word file (German only) when the file is new or the title is still empty.
 * Works with the DV Bern template (Titel_Head / Titel1 styles) and plain Word headings.
 */
const importWordFile: CollectionBeforeValidateHook = async ({ data, originalDoc, req }) => {
  if (!data || req.locale === 'fr') return data
  const idOf = (v: unknown) => (v && typeof v === 'object' ? (v as { id: number | string }).id : (v as number | string | undefined))
  const fileId = idOf(data.wordFile)
  const isNewFile = fileId && fileId !== idOf(originalDoc?.wordFile)
  if (!fileId || (!isNewFile && data.title)) return data

  const html = await loadWordHtml(fileId, req)
  if (!html) return data
  const sections = await splitJobHtml(html)

  if (sections.title) {
    data.title = sections.title
    data.slug = slugify(sections.title) // collection hooks run after field hooks, so set it here
  }
  if (sections.workloadMin) Object.assign(data, { workloadMin: sections.workloadMin, workloadMax: sections.workloadMax })
  for (const key of ['start', 'applyUrl', 'teaser'] as const) {
    if (sections[key] && (isNewFile || !data[key])) data[key] = sections[key]
  }
  for (const { name } of SECTIONS) {
    if (sections[name]) data[name] = await htmlToLexical(sections[name], req.payload.config)
  }
  return data
}

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  labels: { singular: 'Stelle', plural: 'Stellen' },
  admin: {
    useAsTitle: 'title',
    group: 'Inhalte',
    defaultColumns: ['title', 'branch', 'expiresAt', '_status', 'updatedAt'],
    description: 'Neue Stelle: Word-Datei hochladen und speichern, oder die Felder von Hand ausfüllen.',
    hidden: hiddenUnless('hr', 'marketing'),
  },
  access: {
    read: publishedOrLoggedIn,
    create: editableBy('hr', 'marketing'),
    update: editableBy('hr', 'marketing'),
    delete: editableBy('hr', 'marketing'),
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 20 },
  defaultSort: '-updatedAt',
  hooks: {
    beforeValidate: [importWordFile],
    afterChange: [translateToFrench, rebuildOnPublish],
    afterDelete: [rebuildOnDelete],
  },
  fields: [
    localeSwitcherField,
    {
      name: 'wordFile',
      label: 'Aus Word-Datei erstellen (optional)',
      type: 'upload',
      relationTo: 'documents',
      admin: {
        description:
          'Inserat als .docx hochladen und speichern: Titel, Pensum, Eintritt, Bewerbungslink und Abschnitte werden beim Speichern automatisch ausgefüllt. Überschriften wie «Deine Aufgaben», «Dein Profil», «Wir bieten» helfen.',
      },
    },
    { name: 'title', label: 'Titel', type: 'text', required: true, localized: true },
    {
      type: 'row',
      fields: [
        {
          name: 'branch',
          label: 'Bereich',
          type: 'relationship',
          relationTo: 'branches',
          admin: { width: '50%' },
        },
        {
          name: 'employmentType',
          label: 'Art',
          type: 'select',
          defaultValue: 'festanstellung',
          options: [
            { label: 'Festanstellung', value: 'festanstellung' },
            { label: 'Lehrstelle', value: 'lehrstelle' },
            { label: 'Praktikum', value: 'praktikum' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'workloadMin', label: 'Pensum von (%)', type: 'number', min: 10, max: 100, admin: { width: '25%' } },
        { name: 'workloadMax', label: 'Pensum bis (%)', type: 'number', min: 10, max: 100, admin: { width: '25%' } },
        { name: 'location', label: 'Arbeitsort', type: 'text', defaultValue: 'Bern', localized: true, admin: { width: '25%' } },
        { name: 'start', label: 'Eintritt', type: 'text', localized: true, admin: { width: '25%', placeholder: 'nach Vereinbarung' } },
      ],
    },
    {
      name: 'teaser',
      label: 'Kurzbeschreibung',
      type: 'textarea',
      localized: true,
      maxLength: 400,
      admin: { description: 'Erscheint in der Stellenliste und beim Teilen auf LinkedIn. Max. 400 Zeichen.' },
    },
    ...sectionFields,
    {
      name: 'applyUrl',
      label: 'Link zum Bewerbungsformular (Abacus)',
      type: 'text',
      required: true,
      validate: (value: string | null | undefined) =>
        !value || /^https:\/\//.test(value) ? true : 'Bitte einen vollständigen Link mit https:// eingeben.',
      admin: { description: 'Der Button «Jetzt bewerben» führt hierhin.' },
    },
    {
      name: 'contact',
      label: 'Ansprechperson',
      type: 'relationship',
      relationTo: 'team-members',
      admin: { position: 'sidebar' },
    },
    slugField(),
    {
      name: 'expiresAt',
      label: 'Online bis',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' },
        description: 'Danach verschwindet die Stelle automatisch (nächtlicher Neuaufbau). Leer = unbegrenzt.',
      },
    },
    {
      name: 'shareImage',
      label: 'Bild für Social Media (optional)',
      type: 'upload',
      relationTo: 'media',
      admin: { position: 'sidebar' },
    },
    translateCheckbox,
  ],
}
