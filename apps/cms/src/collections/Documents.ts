import type { CollectionConfig } from 'payload'
import { readFile } from 'fs/promises'
import mammoth from 'mammoth'
import { editableBy } from '../access'

/** Word files used to create job postings. The text is extracted on upload. */
export const Documents: CollectionConfig = {
  slug: 'documents',
  labels: { singular: 'Word-Datei', plural: 'Word-Dateien' },
  admin: { group: 'Einstellungen', hidden: true },
  access: {
    read: editableBy('hr', 'marketing'),
    create: editableBy('hr', 'marketing'),
    update: editableBy('hr', 'marketing'),
    delete: editableBy('hr', 'marketing'),
  },
  upload: {
    mimeTypes: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  },
  fields: [
    {
      name: 'html',
      type: 'textarea',
      admin: { readOnly: true, hidden: true },
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, req }) => {
        // With Vercel Blob client uploads the bytes arrive as a temp file instead of a buffer.
        const file = req.file
        const buffer = file?.data?.length ? file.data : file?.tempFilePath ? await readFile(file.tempFilePath) : null
        if (buffer) {
          const { value } = await mammoth.convertToHtml({ buffer })
          data.html = value
        }
        return data
      },
    ],
  },
}
