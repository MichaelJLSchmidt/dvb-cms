import type { GlobalConfig } from 'payload'
import { editableBy } from '../access'

/** Terms DeepL must keep as they are (product names, brand names, …). */
export const Glossary: GlobalConfig = {
  slug: 'glossary',
  label: 'Übersetzungs-Glossar',
  admin: {
    group: 'Einstellungen',
    description: 'Diese Begriffe werden bei der automatischen Übersetzung nicht übersetzt.',
  },
  access: { read: editableBy('hr', 'marketing'), update: editableBy('hr', 'marketing') },
  fields: [
    {
      name: 'terms',
      label: 'Begriffe',
      type: 'array',
      labels: { singular: 'Begriff', plural: 'Begriffe' },
      fields: [{ name: 'term', label: 'Begriff', type: 'text', required: true }],
    },
  ],
}
