import type { CollectionConfig, PayloadRequest } from 'payload'
import { editableBy, hiddenUnless, publishedOrLoggedIn } from '../access'
import { pageBlocks } from '../blocks'
import { rebuildOnDelete, rebuildOnPublish } from '../hooks/triggerRebuild'
import { translateCheckbox, translateToFrench } from '../hooks/translateToFrench'
import { localeSwitcherField } from '../fields/localeSwitcher'
import { slugify } from '../fields/slug'
import { PAGE_TEMPLATES, templateLayout } from '../templates/pages'

const PATH = /^[a-z0-9-]+(\/[a-z0-9-]+)*$/
const frontendUrl = (process.env.FRONTEND_URL || 'http://localhost:4200').replace(/\/$/, '')

/** The live page on the public site (published content, rebuilt about a minute after publishing). */
const liveUrl = (path: unknown, locale?: string) => `${frontendUrl}/${locale || 'de'}${path ? `/${path}` : ''}`

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Seite', plural: 'Seiten' },
  admin: {
    useAsTitle: 'title',
    group: 'Inhalte',
    defaultColumns: ['title', 'path', '_status', 'updatedAt'],
    hidden: hiddenUnless('marketing'),
    description:
      'Neue Seite: «Seite erstellen», Titel eingeben, rechts eine Vorlage und die übergeordnete Seite wählen, speichern. Dann die Platzhalter ersetzen und veröffentlichen. Die Website ist etwa eine Minute später aktualisiert.',
    preview: (doc, { locale }) => liveUrl(doc?.path, locale),
  },
  access: {
    read: publishedOrLoggedIn,
    create: editableBy('marketing'),
    update: editableBy('marketing'),
    delete: editableBy('marketing'),
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 20 },
  hooks: {
    beforeChange: [
      // a new page: address from its title (under its parent page) and blocks from its template
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const homeExists = async () =>
          (
            await req.payload.count({
              collection: 'pages',
              where: { or: [{ path: { equals: '' } }, { path: { exists: false } }] },
              req,
            })
          ).totalDocs > 0
        if (!data.path && data.title && (await homeExists())) {
          const parent = data.parent
            ? await req.payload.findByID({ collection: 'pages', id: data.parent, depth: 0, req }).catch(() => null)
            : null
          data.path = [parent?.path, slugify(data.title)].filter(Boolean).join('/')
        }
        if (!data.layout?.length && data.template && data.template !== 'empty') {
          data.layout = await templateLayout(data.template, data.title ?? '', req)
        }
        return data
      },
    ],
    afterChange: [translateToFrench, rebuildOnPublish],
    afterDelete: [rebuildOnDelete],
  },
  fields: [
    localeSwitcherField,
    { name: 'title', label: 'Titel', type: 'text', required: true, localized: true },
    {
      name: 'template',
      label: 'Vorlage',
      type: 'select',
      defaultValue: 'standard',
      options: [...PAGE_TEMPLATES],
      admin: {
        position: 'sidebar',
        description: 'Füllt die neue Seite beim ersten Speichern mit passenden Blöcken und Platzhaltern.',
        condition: (data) => !data?.id,
      },
    },
    {
      name: 'parent',
      label: 'Übergeordnete Seite',
      type: 'relationship',
      relationTo: 'pages',
      admin: {
        position: 'sidebar',
        description: 'Ordnet die Seite ein: Untermenü und «Brotkrumen»-Pfad. Leer = oberste Ebene.',
      },
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
    },
    {
      name: 'path',
      label: 'Adresse',
      type: 'text',
      localized: true,
      index: true,
      validate: async (value: string | null | undefined, { req, id }: { req: PayloadRequest; id?: number | string }) => {
        if (!value) return true
        if (!PATH.test(value)) return 'Nur Kleinbuchstaben, Zahlen, «-» und «/», z. B. ueber-uns/team'
        const { totalDocs } = await req.payload.count({
          collection: 'pages',
          locale: req.locale === 'fr' ? 'fr' : 'de',
          where: { and: [{ path: { equals: value } }, ...(id ? [{ id: { not_equals: id } }] : [])] },
          req,
        })
        return totalDocs ? 'Diese Adresse hat schon eine andere Seite.' : true
      },
      admin: {
        position: 'sidebar',
        description:
          'Ohne Sprache, z. B. «ki» → /de/ki oder «ueber-uns/team». Bei neuen Seiten leer lassen: wird aus dem Titel erzeugt. Leer = Startseite.',
      },
    },
    {
      type: 'row',
      admin: { position: 'sidebar' },
      fields: [
        { name: 'showInNav', label: 'Im Menü', type: 'checkbox', defaultValue: false },
        { name: 'navOrder', label: 'Position im Menü', type: 'number', defaultValue: 10 },
      ],
    },
    {
      name: 'showInFooter',
      label: 'Im Fussbereich verlinken',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Z. B. Impressum und Datenschutz.' },
    },
    {
      name: 'navHighlight',
      label: 'Im Menü als Button hervorheben',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Für die wichtigste Seite, z. B. Support. Bleibt auf dem Handy neben dem Menü sichtbar.',
        condition: (data) => Boolean(data?.showInNav),
      },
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
