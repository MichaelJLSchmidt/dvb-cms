import type { CollectionConfig } from 'payload'
import { hasRole, isAdmin } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Benutzer', plural: 'Benutzer' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'email', 'roles'], group: 'Einstellungen' },
  auth: true,
  access: {
    read: ({ req }) => (isAdmin(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false),
    create: ({ req }) => isAdmin(req.user),
    update: ({ req }) => (isAdmin(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false),
    delete: ({ req }) => isAdmin(req.user),
    admin: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeChange: [
      // The very first account becomes admin, so the CMS can be set up without the console.
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', req, overrideAccess: true })
        if (totalDocs === 0) data.roles = ['admin']
        return data
      },
    ],
  },
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    {
      name: 'roles',
      label: 'Rollen',
      type: 'select',
      hasMany: true,
      defaultValue: ['hr'],
      saveToJWT: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Marketing', value: 'marketing' },
        { label: 'HR', value: 'hr' },
      ],
      access: { update: ({ req }) => hasRole(req.user) },
      admin: { description: 'HR sieht nur Jobs, Team und Bilder. Marketing verwaltet alle Inhalte.' },
    },
  ],
}
