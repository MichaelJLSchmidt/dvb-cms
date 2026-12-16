import type { CollectionConfig } from 'payload'
import { editableBy, hiddenUnless, publishedOrLoggedIn } from '../access'
import { POST_CATEGORIES, pageBlocks } from '../blocks'
import { slugField } from '../fields/slug'
import { localeSwitcherField } from '../fields/localeSwitcher'
import { rebuildOnDelete, rebuildOnPublish } from '../hooks/triggerRebuild'
import { translateCheckbox, translateToFrench } from '../hooks/translateToFrench'

const frontendUrl = (process.env.FRONTEND_URL || 'http://localhost:4200').replace(/\/$/, '')

/**
 * Insights: news, references, products and articles. Each gets its own page under
 * /de/insights/<kürzel>; the «Beiträge» block lists them (newest first, filterable).
 */
export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Beitrag', plural: 'Beiträge (Insights)' },
  admin: {
    useAsTitle: 'title',
    group: 'Inhalte',
    defaultColumns: ['title', 'category', 'date', '_status'],
    hidden: hiddenUnless('marketing'),
    description:
      'News, Referenzen, Produkte und Fachbeiträge. Jeder Beitrag bekommt eine eigene Seite und erscheint automatisch in den «Beiträge»-Blöcken.',
    preview: (doc, { locale }) => `${frontendUrl}/${locale || 'de'}/insights/${doc?.slug ?? ''}`,
  },
  access: {
    read: publishedOrLoggedIn,
    create: editableBy('marketing'),
    update: editableBy('marketing'),
    delete: editableBy('marketing'),
  },
  defaultSort: '-date',
  versions: { drafts: { autosave: false }, maxPerDoc: 20 },
  hooks: { afterChange: [translateToFrench, rebuildOnPublish], afterDelete: [rebuildOnDelete] },
  fields: [
    localeSwitcherField,
    { name: 'title', label: 'Titel', type: 'text', required: true, localized: true },
    {
      name: 'excerpt',
      label: 'Kurztext',
      type: 'textarea',
      localized: true,
      admin: { description: 'Zwei, drei Sätze für die Übersicht und Google.' },
    },
    { name: 'image', label: 'Titelbild', type: 'upload', relationTo: 'media' },
    {
      name: 'layout',
      label: 'Inhalt',
      type: 'blocks',
      blocks: pageBlocks,
      defaultValue: [{ blockType: 'text' }],
      admin: { initCollapsed: false },
    },
    slugField('title'),
    {
      name: 'category',
      label: 'Art',
      type: 'select',
      required: true,
      defaultValue: 'news',
      options: POST_CATEGORIES,
      admin: { position: 'sidebar' },
    },
    {
      name: 'date',
      label: 'Datum',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd. MMMM yyyy' } },
    },
    {
      name: 'customer',
      label: 'Kunde (optional)',
      type: 'text',
      admin: { position: 'sidebar', description: 'Bei Referenzen, z. B. «Kanton Bern».' },
    },
    translateCheckbox,
  ],
}
