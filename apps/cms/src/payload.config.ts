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
import { requestRebuild } from './hooks/triggerRebuild'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const serverUrl =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
// On Vercel the site (web service) and the CMS share one domain; locally the Angular dev server runs on :4200.
const frontendUrl = process.env.FRONTEND_URL || serverUrl || 'http://localhost:4200'

export default buildConfig({
  serverURL: serverUrl,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' – DV Bern CMS' },
  },
  collections: [Jobs, TeamMembers, Pages, Media, Branches, Users, Documents],
  globals: [Site, Glossary],
  endpoints: [
    {
      // Vercel Cron (daily): rebuild the site so jobs past «Online bis» disappear.
      path: '/nightly-rebuild',
      method: 'get',
      handler: async (req) => {
        const secret = process.env.CRON_SECRET
        if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
          return Response.json({ error: 'Unauthorized' }, { status: 401 })
        }
        await requestRebuild('nightly')
        return Response.json({ ok: true })
      },
    },
  ],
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
      // media is public: serve it straight from Blob so the static site can use the URLs
      collections: { media: { disablePayloadAccessControl: true }, documents: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
  ],
})
