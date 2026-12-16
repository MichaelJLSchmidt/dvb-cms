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

const block = (slug: string, singular: string, fields: Field[], description?: string): Block => ({
  slug,
  labels: { singular, plural: singular },
  admin: description ? { custom: { description } } : undefined,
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

export const pageBlocks: Block[] = [
  Hero, Text, MediaBlock, Stats, Logos, CardGrid, Feature, Story, Numbered, Reference, JobList, JobTeaser, TeamGrid, Faq, Contacts, Contact, Cta,
]
