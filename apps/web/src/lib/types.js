// @ts-check
/**
 * Shape of src/content/content.json, written by scripts/fetch-content.mjs from the Payload API.
 *
 * @typedef {'de' | 'fr'} Locale
 * @typedef {{ url: string, wide: string, alt: string, width?: number, height?: number }} Image
 * @typedef {{ label?: string | null, href?: string | null }} Link
 * @typedef {{ id: number, key: string, title: string }} Branch
 * @typedef {{ id: string, blockType: string, anchor?: string | null, [field: string]: any }} Block
 * @typedef {{ id: number, title: string, path: string, showInNav: boolean, navOrder: number, navHighlight?: boolean,
 *   meta: { title: string | null, description: string | null, image: Image | null }, layout: Block[] }} Page
 * @typedef {{ id: number, title: string, slug: string, teaser: string | null, branch: Branch | null,
 *   employmentType: 'festanstellung' | 'lehrstelle' | 'praktikum', workloadMin: number | null, workloadMax: number | null,
 *   location: string, start: string | null, applyUrl: string, expiresAt: string | null, publishedAt: string,
 *   introHtml: string, tasksHtml: string, profileHtml: string, offerHtml: string,
 *   contact: { name: string, function: string, email: string | null } | null, shareImage: Image | null }} Job
 * @typedef {{ id: number, name: string, function: string, branch: string | null, photo: Image | null }} TeamMember
 * @typedef {{ claim: string | null, contact: { address?: string, phone?: string, email?: string, supportPhone?: string,
 *   supportUrl?: string }, benefits: string[], social: { label: string, href: string }[] }} Site
 * @typedef {{ site: Site, branches: Branch[], pages: Page[], jobs: Job[], team: TeamMember[] }} LocaleContent
 * @typedef {{ generatedAt: string, siteUrl?: string, source: string, locales: Record<Locale, LocaleContent> }} ContentData
 */
export {}
