import type { Field } from 'payload'

/** Put first in translatable collections and globals: large DE/FR tabs with a content status per language. */
export const localeSwitcherField: Field = {
  name: 'localeSwitcher',
  type: 'ui',
  admin: { components: { Field: '/components/LocaleSwitcher#LocaleSwitcher' } },
}
