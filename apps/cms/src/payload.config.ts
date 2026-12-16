import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor, lexicalHTMLField } from '@payloadcms/richtext-lexical'
import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { de } from '@payloadcms/translations/languages/de'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Branches } from './collections/Branches'
import { Documents } from './collections/Documents'
import { Files } from './collections/Files'
import { Jobs } from './collections/Jobs'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { TeamMembers } from './collections/TeamMembers'
import { Users } from './collections/Users'
import { anyone, editableBy } from './access'
import { Glossary } from './globals/Glossary'
import { Site } from './globals/Site'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:4200'

export default buildConfig({
  serverURL:
    process.env.NEXT_PUBLIC_SERVER_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ''),
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' – DV Bern CMS' },
  },
  collections: [Pages, Posts, Jobs, TeamMembers, Media, Files, Branches, Users, Documents],
  globals: [Site, Glossary],
  localization: {
    locales: [
      { code: 'de', label: 'Deutsch' },
      { code: 'fr', label: 'Français' },
    ],
    defaultLocale: 'de',
    fallback: true,
  },
  i18n: { supportedLanguages: { de }, fallbackLanguage: 'de' },
  cors: [frontendUrl.replace(/(https?:\/\/[^/]+).*/, '$1')],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL || '' },
    push: false, // schema changes go through migrations (see README)
  }),
  sharp,
  plugins: [
    formBuilderPlugin({
      fields: { text: true, textarea: true, email: true, select: true, checkbox: true, number: true, message: true,
        country: false, state: false, date: false, payment: false, upload: false },
      formOverrides: {
        labels: { singular: 'Formular', plural: 'Formulare' },
        admin: { group: 'Formulare' },
        access: { read: anyone, create: editableBy('marketing'), update: editableBy('marketing'), delete: editableBy('marketing') },
        // the static site shows the confirmation as HTML
        fields: ({ defaultFields }) => [
          ...defaultFields,
          lexicalHTMLField({ htmlFieldName: 'confirmationMessageHtml', lexicalFieldName: 'confirmationMessage' }),
        ],
      },
      formSubmissionOverrides: {
        labels: { singular: 'Einsendung', plural: 'Formular-Einsendungen' },
        admin: { group: 'Formulare', defaultColumns: ['form', 'createdAt'] },
        // anyone may send a form; only the team reads what came in
        access: { create: anyone, read: editableBy('marketing', 'hr'), update: () => false, delete: editableBy('marketing') },
      },
    }),
    seoPlugin({
      collections: ['pages', 'posts'],
      uploadsCollection: 'media',
      tabbedUI: false,
      generateTitle: ({ doc }) => `${doc?.title ?? ''} – DV Bern`,
      generateURL: ({ doc, collectionSlug, locale }) =>
        collectionSlug === 'posts'
          ? `${frontendUrl}/${locale ?? 'de'}/insights/${doc?.slug ?? ''}`
          : `${frontendUrl}/${locale ?? 'de'}/${doc?.path ?? ''}`,
    }),
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true, // same DB schema with or without Blob (local dev has no token)
      // media is public: serve it straight from Blob so the static site can use the URLs
      collections: {
        media: { disablePayloadAccessControl: true },
        documents: { disablePayloadAccessControl: true },
        files: { disablePayloadAccessControl: true },
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
  ],
})
