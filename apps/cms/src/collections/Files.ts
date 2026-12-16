import type { CollectionConfig } from 'payload'
import { anyone, editableBy } from '../access'
import { rebuildOnDelete, rebuildOnPublish } from '../hooks/triggerRebuild'

/** Downloads for the «Downloads» block: PDFs, Office files, ZIPs. */
export const Files: CollectionConfig = {
  slug: 'files',
  labels: { singular: 'Datei', plural: 'Dateien (Downloads)' },
  admin: { group: 'Inhalte', useAsTitle: 'title', defaultColumns: ['title', 'filename', 'filesize', 'updatedAt'] },
  access: {
    read: anyone,
    create: editableBy('hr', 'marketing'),
    update: editableBy('hr', 'marketing'),
    delete: editableBy('hr', 'marketing'),
  },
  hooks: { afterChange: [rebuildOnPublish], afterDelete: [rebuildOnDelete] },
  upload: {
    mimeTypes: [
      'application/pdf',
      'application/zip',
      'application/vnd.openxmlformats-officedocument.*',
      'application/msword',
      'application/vnd.ms-excel',
      'application/vnd.ms-powerpoint',
    ],
  },
  fields: [
    {
      name: 'title',
      label: 'Titel',
      type: 'text',
      required: true,
      localized: true,
      admin: { description: 'So erscheint die Datei in der Liste, z. B. «Factsheet kiBon».' },
    },
    { name: 'description', label: 'Kurzbeschreibung', type: 'text', localized: true },
  ],
}
