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

const block = (slug: string, singular: string, fields: Field[], description?: string): Block => ({
  slug,
  labels: { singular, plural: singular },
  admin: description ? { custom: { description } } : undefined,
  fields: [...fields, anchorField],
})

export const Hero = block('hero', 'Einstieg (Hero)', [
  { name: 'eyebrow', label: 'Dachzeile', type: 'text', localized: true },
  { name: 'heading', label: 'Titel', type: 'text', required: true, localized: true },
  { name: 'lead', label: 'Lead', type: 'textarea', localized: true },
  link('primary', 'Hauptbutton'),
  link('secondary', 'Zweiter Button'),
  {
    name: 'variant',
    label: 'Darstellung',
    type: 'select',
    defaultValue: 'dawn',
    options: [
      { label: 'Morgenrot (Verlauf)', value: 'dawn' },
      { label: 'Nacht (dunkel)', value: 'night' },
      { label: 'Papier (hell)', value: 'paper' },
    ],
  },
])

export const Text = block('text', 'Text', [
  { name: 'heading', label: 'Titel', type: 'text', localized: true },
  ...richText('body', 'Text'),
])

export const MediaBlock = block('media', 'Bild', [
  { name: 'image', label: 'Bild', type: 'upload', relationTo: 'media', required: true },
  { name: 'caption', label: 'Bildlegende', type: 'text', localized: true },
])

export const Stats = block('stats', 'Kennzahlen', [
  { name: 'heading', label: 'Titel', type: 'text', localized: true },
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
  { name: 'heading', label: 'Titel', type: 'text', localized: true },
  {
    name: 'cards',
    label: 'Kacheln',
    type: 'array',
    fields: [
      { name: 'title', label: 'Titel', type: 'text', required: true, localized: true },
      { name: 'text', label: 'Text', type: 'textarea', localized: true },
      { name: 'href', label: 'Link', type: 'text', localized: true },
      { name: 'image', label: 'Bild', type: 'upload', relationTo: 'media' },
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
  { name: 'heading', label: 'Titel', type: 'text', localized: true },
  {
    name: 'branches',
    label: 'Nur diese Bereiche (leer = alle)',
    type: 'relationship',
    relationTo: 'branches',
    hasMany: true,
  },
])

export const JobTeaser = block('jobTeaser', 'Stellen-Hinweis', [
  { name: 'heading', label: 'Titel', type: 'text', localized: true },
  { name: 'text', label: 'Text', type: 'textarea', localized: true },
  link('link', 'Button'),
])

export const TeamGrid = block('teamGrid', 'Team-Übersicht', [
  { name: 'heading', label: 'Titel', type: 'text', localized: true },
  { name: 'showFilter', label: 'Filter nach Bereich anzeigen', type: 'checkbox', defaultValue: true },
])

export const Faq = block('faq', 'Fragen & Antworten', [
  { name: 'heading', label: 'Titel', type: 'text', localized: true },
  {
    name: 'items',
    label: 'Fragen',
    type: 'array',
    fields: [
      { name: 'question', label: 'Frage', type: 'text', required: true, localized: true },
      { name: 'answer', label: 'Antwort', type: 'textarea', required: true, localized: true },
    ],
  },
])

export const Contact = block('contact', 'Kontakt', [
  { name: 'heading', label: 'Titel', type: 'text', localized: true },
  { name: 'text', label: 'Text', type: 'textarea', localized: true },
  { name: 'person', label: 'Ansprechperson', type: 'relationship', relationTo: 'team-members' },
])

export const Cta = block('cta', 'Handlungsaufforderung', [
  { name: 'heading', label: 'Titel', type: 'text', required: true, localized: true },
  { name: 'text', label: 'Text', type: 'textarea', localized: true },
  link('link', 'Button'),
])

export const pageBlocks: Block[] = [
  Hero, Text, MediaBlock, Stats, CardGrid, Reference, JobList, JobTeaser, TeamGrid, Faq, Contact, Cta,
]
