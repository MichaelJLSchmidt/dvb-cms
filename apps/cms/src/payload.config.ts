import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { de } from '@payloadcms/translations/languages/de'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Branches } from './collections/Branches'
import { Documents } from './collections/Documents'
import { Jobs } from './collections/Jobs'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { TeamMembers } from './collections/TeamMembers'
import { Users } from './collections/Users'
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
  collections: [Jobs, TeamMembers, Pages, Media, Branches, Users, Documents],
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
    seoPlugin({
      collections: ['pages'],
      uploadsCollection: 'media',
      tabbedUI: false,
      generateTitle: ({ doc }) => `${doc?.title ?? ''} – DV Bern`,
      generateURL: ({ doc, locale }) => `${frontendUrl}/${locale ?? 'de'}/${doc?.path ?? ''}`,
    }),
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true, // same DB schema with or without Blob (local dev has no token)
      // media is public: serve it straight from Blob so the static site can use the URLs
      collections: { media: { disablePayloadAccessControl: true }, documents: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
  ],
})
