import type { Block, Field } from 'payload'
import { lexicalHTMLField } from '@payloadcms/richtext-lexical'
import { anchorField } from '../fields/anchor'

/** Each block maps 1:1 to a web component on the site (dv-hero, dv-text, …). */
const richText = (name: string, label: string): Field[] => [
  { name, label, type: 'richText', localized: true },
  lexicalHTMLField({ htmlFieldName: `${name}Html`, lexicalFieldName: name }),
]

const link = (name: string, label: string): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', label: 'Text', type: 'text', localized: true, admin: { width: '50%' } },
        {
          name: 'href',
          label: 'Link',
          type: 'text',
          localized: true,
          admin: { width: '50%', placeholder: '/de/kontakt oder https://…' },
        },
      ],
    },
  ],
})

const eyebrow: Field = {
  name: 'eyebrow',
  label: 'Dachzeile',
  type: 'text',
  localized: true,
  admin: { description: 'Kleine Zeile über dem Titel, z. B. «Leistungen».' },
}

const heading = (required = false): Field => ({
  name: 'heading',
  label: 'Titel',
  type: 'text',
  required,
  localized: true,
  admin: { description: 'Zwei Takte: «Thema. Aussage.» Der erste Satz erscheint grau, der zweite dunkel.' },
})

/** Line drawings of the art direction (dv-line-art on the site). */
const art = (defaultValue?: string): Field => ({
  name: 'art',
  label: 'Linienzeichnung',
  type: 'select',
  defaultValue,
  options: [
    { label: 'Ringe (Beratung)', value: 'rings' },
    { label: 'Zeilen (Software)', value: 'bars' },
    { label: 'Netz (Infrastruktur)', value: 'nodes' },
    { label: 'Puls', value: 'wave' },
    { label: 'Stufen (Aufbau)', value: 'steps' },
  ],
})

/** Array rows show their name or title instead of «Eintrag 01». */
const rowLabels = { initCollapsed: true, components: { RowLabel: '/components/RowLabel#NameRowLabel' } }

/**
 * Sections of the «Block hinzufügen» picker, in picker order. Each block also shows a preview
 * picture: public/blocks/<slug>.jpg, made from the real web component by
 * apps/web/scripts/block-previews.mjs (run it again after changing how a block looks).
 */
const GROUPS: Record<string, string[]> = {
  '1 · Einstieg': ['hero'],
  '2 · Text & Bild': ['text', 'split', 'media', 'gallery', 'video', 'quote'],
  '3 · Inhalte gliedern': ['cardGrid', 'feature', 'numbered', 'stats', 'faq', 'story'],
  '4 · Vertrauen & Beiträge': ['logos', 'reference', 'posts'],
  '5 · Karriere & Team': ['jobList', 'jobTeaser', 'teamGrid'],
  '6 · Kontakt & Abschluss': ['contact', 'contacts', 'form', 'downloads', 'cta'],
}
const groupOf = (slug: string) => Object.entries(GROUPS).find(([, slugs]) => slugs.includes(slug))?.[0]

const block = (slug: string, singular: string, fields: Field[], description?: string): Block => ({
  slug,
  labels: { singular, plural: singular },
  admin: {
    group: groupOf(slug),
    images: { thumbnail: { url: `/blocks/${slug}.jpg`, alt: description ?? singular } },
    ...(description ? { custom: { description } } : {}),
  },
  fields: [...fields, anchorField],
})

export const Hero = block('hero', 'Einstieg (Hero)', [
  eyebrow,
  heading(true),
  { name: 'lead', label: 'Lead', type: 'textarea', localized: true },
  link('primary', 'Hauptbutton'),
  link('secondary', 'Zweiter Button'),
  {
    name: 'tags',
    label: 'Etiketten im Bild',
    type: 'text',
    localized: true,
    admin: { description: 'Bis zu fünf kurze Begriffe, durch Komma getrennt, z. B. «Bern, ISO 27001, KI». Nur bei Bernstein und Nacht.' },
  },
  {
    name: 'variant',
    label: 'Darstellung',
    type: 'select',
    defaultValue: 'dawn',
    options: [
      { label: 'Bernstein (helles Glühen)', value: 'dawn' },
      { label: 'Nacht (dunkel mit Glühen)', value: 'night' },
      { label: 'Papier (ruhig, für Unterseiten)', value: 'paper' },
    ],
  },
])

export const Text = block('text', 'Text', [
  heading(),
  ...richText('body', 'Text'),
])

export const MediaBlock = block('media', 'Bild', [
  { name: 'image', label: 'Bild', type: 'upload', relationTo: 'media', required: true },
  { name: 'caption', label: 'Bildlegende', type: 'text', localized: true },
])

export const Stats = block('stats', 'Kennzahlen', [
  eyebrow,
  heading(),
  {
    name: 'items',
    label: 'Zahlen',
    type: 'array',
    maxRows: 4,
    fields: [
      { name: 'value', label: 'Zahl', type: 'text', required: true, admin: { placeholder: '300+' } },
      { name: 'label', label: 'Beschriftung', type: 'text', required: true, localized: true },
    ],
  },
])

export const CardGrid = block('cardGrid', 'Kacheln', [
  eyebrow,
  heading(),
  { name: 'lead', label: 'Lead', type: 'textarea', localized: true },
  {
    name: 'cards',
    label: 'Kacheln',
    type: 'array',
    admin: rowLabels,
    fields: [
      { name: 'title', label: 'Titel', type: 'text', required: true, localized: true },
      { name: 'text', label: 'Text', type: 'textarea', localized: true },
      { name: 'href', label: 'Link', type: 'text', localized: true },
      art(),
      { name: 'image', label: 'Bild (statt Linienzeichnung)', type: 'upload', relationTo: 'media' },
    ],
  },
])

export const Reference = block('reference', 'Referenz', [
  { name: 'customer', label: 'Kunde', type: 'text', required: true },
  { name: 'logo', label: 'Logo', type: 'upload', relationTo: 'media' },
  { name: 'quote', label: 'Zitat', type: 'textarea', localized: true },
  { name: 'author', label: 'Zitiert', type: 'text', localized: true },
  ...richText('body', 'Projektbeschreibung'),
])

export const JobList = block('jobList', 'Stellenliste', [
  heading(),
  {
    name: 'branches',
    label: 'Nur diese Bereiche (leer = alle)',
    type: 'relationship',
    relationTo: 'branches',
    hasMany: true,
  },
])

export const JobTeaser = block('jobTeaser', 'Stellen-Hinweis', [
  heading(),
  { name: 'text', label: 'Text', type: 'textarea', localized: true },
  link('link', 'Button'),
])

export const TeamGrid = block('teamGrid', 'Team-Übersicht', [
  heading(),
  { name: 'showFilter', label: 'Filter nach Bereich anzeigen', type: 'checkbox', defaultValue: true },
])

export const Faq = block('faq', 'Fragen & Antworten', [
  eyebrow,
  heading(),
  {
    name: 'items',
    label: 'Fragen',
    type: 'array',
    admin: rowLabels,
    fields: [
      { name: 'question', label: 'Frage', type: 'text', required: true, localized: true },
      { name: 'answer', label: 'Antwort', type: 'textarea', required: true, localized: true },
    ],
  },
])

export const Contact = block('contact', 'Kontakt', [
  heading(),
  { name: 'text', label: 'Text', type: 'textarea', localized: true },
  { name: 'person', label: 'Ansprechperson', type: 'relationship', relationTo: 'team-members' },
])

export const Cta = block('cta', 'Handlungsaufforderung', [
  eyebrow,
  heading(true),
  { name: 'text', label: 'Text', type: 'textarea', localized: true },
  link('link', 'Button'),
  link('secondary', 'Zweiter Button'),
])

export const Logos = block('logos', 'Kunden-Logos', [
  { name: 'heading', label: 'Beschriftung', type: 'text', localized: true, admin: { placeholder: 'Vertrauen auf DV Bern' } },
  {
    name: 'items',
    label: 'Kunden',
    type: 'array',
    admin: { description: 'Ohne Logo erscheint der Name als Schriftzug. Ab 6 Einträgen läuft die Reihe langsam durch.' },
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'logo', label: 'Logo', type: 'upload', relationTo: 'media' },
    ],
  },
])

export const Feature = block('feature', 'Schwerpunkt', [
  eyebrow,
  heading(true),
  { name: 'text', label: 'Text', type: 'textarea', localized: true },
  link('link', 'Button'),
  {
    type: 'row',
    fields: [
      { ...art('wave'), admin: { width: '33%' } } as Field,
      {
        name: 'tone',
        label: 'Stimmung',
        type: 'select',
        defaultValue: 'light',
        options: [
          { label: 'Hell', value: 'light' },
          { label: 'Dunkel (Seite wird beim Scrollen dunkel)', value: 'dark' },
        ],
        admin: { width: '33%' },
      },
      { name: 'flip', label: 'Zeichnung links', type: 'checkbox', admin: { width: '33%' } },
    ],
  },
])

export const Numbered = block('numbered', 'Nummerierte Liste', [
  eyebrow,
  heading(),
  { name: 'lead', label: 'Lead', type: 'textarea', localized: true },
  {
    name: 'items',
    label: 'Einträge',
    type: 'array',
    admin: rowLabels,
    fields: [
      { name: 'title', label: 'Titel', type: 'text', required: true, localized: true },
      { name: 'text', label: 'Text', type: 'textarea', localized: true },
      art(),
    ],
  },
])

export const Story = block(
  'story',
  'Scroll-Geschichte (dunkel)',
  [
    eyebrow,
    heading(true),
    { name: 'lead', label: 'Lead', type: 'textarea', localized: true },
    {
      name: 'steps',
      label: 'Schritte',
      type: 'array',
      admin: rowLabels,
      minRows: 2,
      maxRows: 4,
      fields: [
        { name: 'title', label: 'Titel', type: 'text', required: true, localized: true },
        { name: 'text', label: 'Text', type: 'textarea', localized: true },
        {
          name: 'nodes',
          label: 'Begriffe in der Grafik',
          type: 'text',
          localized: true,
          admin: { description: 'Zwei oder drei Begriffe, durch Komma getrennt. Sie erscheinen als Punkte im Netz.' },
        },
      ],
    },
  ],
  'Beim Scrollen bleibt die Grafik stehen und baut sich Schritt für Schritt auf.',
)

export const Contacts = block(
  'contacts',
  'Ansprechstellen (z. B. Support)',
  [
    eyebrow,
    heading(),
    { name: 'lead', label: 'Lead', type: 'textarea', localized: true },
    {
      name: 'items',
      label: 'Ansprechstellen',
      labels: { singular: 'Ansprechstelle', plural: 'Ansprechstellen' },
      type: 'array',
      minRows: 1,
      admin: rowLabels,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', label: 'Name (z. B. Produkt)', type: 'text', required: true },
            {
              name: 'anchor',
              label: 'Anker',
              type: 'text',
              admin: { description: 'Für Direktlinks, z. B. «kibon» → /de/support#kibon' },
            },
          ],
        },
        { name: 'text', label: 'Beschreibung', type: 'textarea', localized: true },
        { name: 'hours', label: 'Erreichbarkeit', type: 'text', localized: true },
        {
          type: 'row',
          fields: [
            { name: 'phone', label: 'Telefon', type: 'text' },
            { name: 'email', label: 'E-Mail', type: 'email' },
          ],
        },
        { name: 'note', label: 'Hinweis', type: 'textarea', localized: true },
        {
          name: 'links',
          label: 'Buttons',
          type: 'array',
          maxRows: 3,
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'label', label: 'Text', type: 'text', required: true, localized: true },
                { name: 'href', label: 'Link', type: 'text', required: true, localized: true },
              ],
            },
          ],
        },
      ],
    },
  ],
  'Teams mit Erreichbarkeit, Telefon, E-Mail und Buttons. Mit mehreren Einträgen als Reiter.',
)

export const Split = block('split', 'Text mit Bild', [
  eyebrow,
  heading(),
  ...richText('body', 'Text'),
  {
    type: 'row',
    fields: [
      { name: 'image', label: 'Bild', type: 'upload', relationTo: 'media', required: true, admin: { width: '50%' } },
      {
        name: 'imageSide',
        label: 'Bild',
        type: 'select',
        defaultValue: 'right',
        options: [
          { label: 'rechts', value: 'right' },
          { label: 'links', value: 'left' },
        ],
        admin: { width: '50%' },
      },
    ],
  },
  link('link', 'Button'),
])

export const Gallery = block('gallery', 'Bildergalerie', [
  heading(),
  {
    name: 'display',
    label: 'Darstellung',
    type: 'select',
    defaultValue: 'slider',
    options: [
      { label: 'Laufband (wischen, Pfeile)', value: 'slider' },
      { label: 'Raster', value: 'grid' },
    ],
  },
  {
    name: 'items',
    label: 'Bilder',
    type: 'array',
    minRows: 2,
    admin: { initCollapsed: true },
    fields: [
      { name: 'image', label: 'Bild', type: 'upload', relationTo: 'media', required: true },
      { name: 'caption', label: 'Bildlegende', type: 'text', localized: true },
    ],
  },
])

export const Video = block('video', 'Video', [
  heading(),
  {
    name: 'url',
    label: 'Video-Link',
    type: 'text',
    required: true,
    localized: true,
    admin: {
      placeholder: 'https://www.youtube.com/watch?v=… oder https://vimeo.com/…',
      description: 'YouTube, Vimeo oder eine MP4-Datei. Das Video lädt erst beim Klick (Datenschutz).',
    },
  },
  { name: 'poster', label: 'Vorschaubild', type: 'upload', relationTo: 'media' },
  { name: 'caption', label: 'Bildlegende', type: 'text', localized: true },
])

export const Quote = block('quote', 'Zitat', [
  { name: 'quote', label: 'Zitat', type: 'textarea', required: true, localized: true },
  {
    type: 'row',
    fields: [
      { name: 'author', label: 'Name', type: 'text', admin: { width: '50%' } },
      { name: 'role', label: 'Funktion, Firma', type: 'text', localized: true, admin: { width: '50%' } },
    ],
  },
  { name: 'image', label: 'Porträt', type: 'upload', relationTo: 'media' },
])

export const Downloads = block('downloads', 'Downloads', [
  eyebrow,
  heading(),
  {
    name: 'files',
    label: 'Dateien',
    type: 'relationship',
    relationTo: 'files',
    hasMany: true,
    required: true,
    admin: { description: 'PDF, Word, Excel … Neue Dateien unter «Dateien» hochladen oder hier direkt.' },
  },
])

export const POST_CATEGORIES = [
  { label: 'News', value: 'news' },
  { label: 'Referenz', value: 'referenz' },
  { label: 'Produkt', value: 'produkt' },
  { label: 'Fachbeitrag', value: 'fachbeitrag' },
]

export const Posts = block('posts', 'Beiträge', [
  eyebrow,
  heading(),
  { name: 'lead', label: 'Lead', type: 'textarea', localized: true },
  {
    type: 'row',
    fields: [
      {
        name: 'categories',
        label: 'Nur diese Arten (leer = alle)',
        type: 'select',
        hasMany: true,
        options: POST_CATEGORIES,
        admin: { width: '50%' },
      },
      { name: 'limit', label: 'Wie viele (0 = alle)', type: 'number', defaultValue: 3, min: 0, admin: { width: '25%' } },
      { name: 'showFilter', label: 'Filter anzeigen', type: 'checkbox', admin: { width: '25%' } },
    ],
  },
  {
    name: 'selected',
    label: 'Bestimmte Beiträge (statt der neusten)',
    type: 'relationship',
    relationTo: 'posts',
    hasMany: true,
  },
  link('link', 'Button, z. B. «Alle Beiträge»'),
])

export const FormBlock = block('form', 'Formular', [
  eyebrow,
  heading(),
  { name: 'text', label: 'Text', type: 'textarea', localized: true },
  {
    name: 'form',
    label: 'Formular',
    type: 'relationship',
    relationTo: 'forms',
    required: true,
    admin: { description: 'Felder und Bestätigung unter «Formulare». Einsendungen unter «Formular-Einsendungen».' },
  },
])

const ALL: Block[] = [
  Hero, Text, Split, MediaBlock, Gallery, Video, Quote, Stats, Logos, CardGrid, Feature, Story, Numbered, Reference, Posts,
  JobList, JobTeaser, TeamGrid, Faq, Contacts, Contact, FormBlock, Downloads, Cta,
]

/** All blocks, in picker order (group by group). */
export const pageBlocks: Block[] = Object.values(GROUPS)
  .flat()
  .map((slug) => ALL.find((b) => b.slug === slug))
  .filter((b): b is Block => Boolean(b))
