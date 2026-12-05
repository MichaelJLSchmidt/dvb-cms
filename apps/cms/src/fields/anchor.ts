import type { Field } from 'payload'
import { slugify } from './slug'

/** Optional anchor so campaigns can deep-link to a section, e.g. /de/ki#referenzen. */
export const anchorField: Field = {
  name: 'anchor',
  label: 'Sprungmarke (optional)',
  type: 'text',
  admin: {
    description: 'Für Direktlinks auf diesen Abschnitt, z. B. «referenzen» → /de/ki#referenzen',
  },
  hooks: {
    beforeValidate: [({ value }) => (typeof value === 'string' && value ? slugify(value) : value)],
  },
}
