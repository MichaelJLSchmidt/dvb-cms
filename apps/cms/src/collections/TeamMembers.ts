import type { CollectionConfig } from 'payload'
import { anyone, editableBy, hiddenUnless } from '../access'
import { rebuildOnDelete, rebuildOnPublish } from '../hooks/triggerRebuild'
import { localeSwitcherField } from '../fields/localeSwitcher'

/**
 * Everyone on the team page. Saving goes live right away (no drafts), to keep it simple for HR.
 * «Online ab» / «Offline ab» schedule joiners and leavers; the nightly site build applies them.
 */
export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Teammitglied', plural: 'Team' },
  admin: {
    useAsTitle: 'name',
    group: 'Inhalte',
    defaultColumns: ['name', 'function', 'branch', 'onlineFrom', 'onlineUntil'],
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
    localeSwitcherField,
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
      name: 'onlineFrom',
      label: 'Online ab',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' },
        description: 'Für neue Mitarbeitende den ersten Arbeitstag wählen: Die Person erscheint ab diesem Tag auf der Website.',
      },
    },
    {
      name: 'onlineUntil',
      label: 'Offline ab (optional)',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' },
        description: 'Bei Austritt: Ab diesem Tag ist die Person nicht mehr auf der Website. Leer = bleibt online.',
      },
      validate: (value: unknown, { siblingData }: { siblingData: { onlineFrom?: string } }) =>
        !value || !siblingData.onlineFrom || String(value).slice(0, 10) > siblingData.onlineFrom.slice(0, 10)
          ? true
          : '«Offline ab» muss nach «Online ab» liegen.',
    },
  ],
}
