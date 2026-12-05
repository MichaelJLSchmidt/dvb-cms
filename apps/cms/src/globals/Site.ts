import type { GlobalConfig } from 'payload'
import { anyone, editableBy } from '../access'
import { rebuildOnGlobalChange } from '../hooks/triggerRebuild'
import { localeSwitcherField } from '../fields/localeSwitcher'

export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Website',
  admin: { group: 'Einstellungen' },
  access: { read: anyone, update: editableBy('marketing') },
  hooks: { afterChange: [rebuildOnGlobalChange] },
  fields: [
    localeSwitcherField,
    { name: 'claim', label: 'Claim', type: 'text', localized: true },
    {
      name: 'contact',
      label: 'Kontakt',
      type: 'group',
      fields: [
        { name: 'address', label: 'Adresse', type: 'textarea' },
        { name: 'phone', label: 'Telefon', type: 'text' },
        { name: 'email', label: 'E-Mail', type: 'email' },
        { name: 'supportPhone', label: 'Support-Telefon', type: 'text' },
        { name: 'supportUrl', label: 'Support-Portal', type: 'text' },
      ],
    },
    {
      name: 'benefits',
      label: 'Benefits für Stellen',
      type: 'array',
      admin: { description: 'Erscheinen auf jeder Stellenseite unter «Was wir dir bieten».' },
      fields: [{ name: 'text', label: 'Text', type: 'text', required: true, localized: true }],
    },
    {
      name: 'social',
      label: 'Social Media',
      type: 'array',
      fields: [
        { name: 'label', label: 'Name', type: 'text', required: true },
        { name: 'href', label: 'Link', type: 'text', required: true },
      ],
    },
  ],
}
