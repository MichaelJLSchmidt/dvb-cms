import type { CollectionConfig } from 'payload'
import { anyone, editableBy, hiddenUnless } from '../access'
import { rebuildOnDelete, rebuildOnPublish } from '../hooks/triggerRebuild'

/** Everyone on the team page. Saving goes live right away (no drafts), to keep it simple for HR. */
export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Teammitglied', plural: 'Team' },
  admin: {
    useAsTitle: 'name',
    group: 'Inhalte',
    defaultColumns: ['name', 'function', 'branch', 'visible'],
    listSearchableFields: ['name', 'function'],
    description: 'Änderungen sind nach dem Speichern in wenigen Minuten auf der Website sichtbar.',
    hidden: hiddenUnless('hr', 'marketing'),
  },
  access: {
    read: anyone,
    create: editableBy('hr', 'marketing'),
    update: editableBy('hr', 'marketing'),
    delete: editableBy('hr', 'marketing'),
  },
  defaultSort: 'name',
  hooks: { afterChange: [rebuildOnPublish], afterDelete: [rebuildOnDelete] },
  fields: [
    { name: 'name', label: 'Vor- und Nachname', type: 'text', required: true },
    { name: 'function', label: 'Funktion', type: 'text', required: true, localized: true },
    { name: 'branch', label: 'Bereich', type: 'relationship', relationTo: 'branches', required: true },
    {
      name: 'photo',
      label: 'Foto (optional)',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Ohne Foto zeigt die Website ein Platzhalterbild.' },
    },
    { name: 'email', label: 'E-Mail (optional)', type: 'email', admin: { position: 'sidebar' } },
    {
      name: 'visible',
      label: 'Auf der Website anzeigen',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
  ],
}
