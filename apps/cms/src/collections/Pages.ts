import type { CollectionConfig } from 'payload'
import { editableBy, hiddenUnless, publishedOrLoggedIn } from '../access'
import { pageBlocks } from '../blocks'
import { rebuildOnDelete, rebuildOnPublish } from '../hooks/triggerRebuild'
import { translateCheckbox, translateToFrench } from '../hooks/translateToFrench'
import { localeSwitcherField } from '../fields/localeSwitcher'

const PATH = /^[a-z0-9-]+(\/[a-z0-9-]+)*$/

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Seite', plural: 'Seiten' },
  admin: {
    useAsTitle: 'title',
    group: 'Inhalte',
    defaultColumns: ['title', 'path', '_status', 'updatedAt'],
    hidden: hiddenUnless('marketing'),
  },
  access: {
    read: publishedOrLoggedIn,
    create: editableBy('marketing'),
    update: editableBy('marketing'),
    delete: editableBy('marketing'),
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 20 },
  hooks: { afterChange: [translateToFrench, rebuildOnPublish], afterDelete: [rebuildOnDelete] },
  fields: [
    localeSwitcherField,
    { name: 'title', label: 'Titel', type: 'text', required: true, localized: true },
    {
      name: 'path',
      label: 'Adresse',
      type: 'text',
      localized: true,
      index: true,
      validate: (value: string | null | undefined) =>
        !value || PATH.test(value) ? true : 'Nur Kleinbuchstaben, Zahlen, «-» und «/», z. B. ueber-uns/team',
      admin: {
        position: 'sidebar',
        description: 'Ohne Sprache, z. B. «ki» → /de/ki oder «ueber-uns/team». Leer = Startseite.',
      },
    },
    {
      type: 'row',
      admin: { position: 'sidebar' },
      fields: [
        { name: 'showInNav', label: 'Im Hauptmenü', type: 'checkbox', defaultValue: false },
        { name: 'navOrder', label: 'Position im Menü', type: 'number', defaultValue: 10 },
      ],
    },
    {
      name: 'layout',
      label: 'Inhalt',
      type: 'blocks',
      blocks: pageBlocks,
      admin: { initCollapsed: false },
    },
    translateCheckbox,
  ],
}
