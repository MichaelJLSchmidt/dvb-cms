import type { CollectionConfig } from 'payload'
import { anyone, editableBy } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Bild', plural: 'Bilder' },
  admin: { group: 'Inhalte' },
  access: {
    read: anyone,
    create: editableBy('hr', 'marketing'),
    update: editableBy('hr', 'marketing'),
    delete: editableBy('hr', 'marketing'),
  },
  upload: {
    mimeTypes: ['image/*'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 480 },
      { name: 'card', width: 960 },
      { name: 'wide', width: 1920 },
    ],
  },
  fields: [
    {
      name: 'alt',
      label: 'Bildbeschreibung',
      type: 'text',
      required: true,
      localized: true,
      admin: { description: 'Kurz beschreiben, was zu sehen ist (für Screenreader und Google).' },
    },
  ],
}
