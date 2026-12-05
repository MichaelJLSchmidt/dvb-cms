import type { Field } from 'payload'

const MAX = 80

export const slugify = (value: string): string => {
  const slug = value
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  // cut long slugs at a word boundary
  return slug.length > MAX ? slug.slice(0, MAX + 1).replace(/-[^-]*$/, '') : slug
}

/** Localized URL slug, generated from `sourceField` when left empty. */
export const slugField = (sourceField = 'title'): Field => ({
  name: 'slug',
  label: 'URL-Kürzel',
  type: 'text',
  localized: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'Wird automatisch aus dem Titel erzeugt.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.trim()) return slugify(value)
        const source = data?.[sourceField]
        return typeof source === 'string' ? slugify(source) : value
      },
    ],
  },
})
