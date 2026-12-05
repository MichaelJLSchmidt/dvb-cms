import type { Access } from 'payload'

export type Role = 'admin' | 'marketing' | 'hr'

type MaybeUser = { roles?: Role[] | null } | null | undefined

export const hasRole = (user: MaybeUser, ...roles: Role[]): boolean =>
  Boolean(user?.roles?.some((role) => role === 'admin' || roles.includes(role)))

export const isAdmin = (user: MaybeUser): boolean => hasRole(user)

/** Write access for admins plus the given roles. */
export const editableBy =
  (...roles: Role[]): Access =>
  ({ req }) =>
    hasRole(req.user, ...roles)

/** Anonymous visitors only see published documents; logged-in users see drafts too. */
export const publishedOrLoggedIn: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } }

export const anyone: Access = () => true

/** Hides a collection in the admin navigation unless the user has one of the roles. */
export const hiddenUnless =
  (...roles: Role[]) =>
  ({ user }: { user: unknown }) =>
    !hasRole(user as MaybeUser, ...roles)
