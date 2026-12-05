import type { CollectionConfig } from 'payload'
import { anyone, editableBy, hiddenUnless } from '../access'
import { rebuildOnDelete, rebuildOnPublish } from '../hooks/triggerRebuild'
import { localeSwitcherField } from '../fields/localeSwitcher'

/** Business units: Digital Consulting, Software, IT-Services, HR & Finance. Used to filter team and jobs. */
export const Branches: CollectionConfig = {
  slug: 'branches',
  labels: { singular: 'Bereich', plural: 'Bereiche' },
  admin: { useAsTitle: 'title', group: 'Einstellungen', hidden: hiddenUnless('marketing') },
  access: { read: anyone, create: editableBy('marketing'), update: editableBy('marketing'), delete: editableBy() },
  defaultSort: 'order',
  hooks: { afterChange: [rebuildOnPublish], afterDelete: [rebuildOnDelete] },
  fields: [
    localeSwitcherField,
    { name: 'title', label: 'Name', type: 'text', required: true, localized: true },
    {
      name: 'key',
      label: 'Schlüssel',
      type: 'text',
      required: true,
      unique: true,
      admin: { position: 'sidebar', description: 'Technischer Name für Filter, z. B. «software». Nicht ändern.' },
    },
    { name: 'order', label: 'Reihenfolge', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
