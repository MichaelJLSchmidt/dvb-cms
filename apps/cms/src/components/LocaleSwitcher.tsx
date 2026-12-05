'use client'
import { useConfig, useDocumentInfo, useLocale, useRouteTransition } from '@payloadcms/ui'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import './LocaleSwitcher.scss'

type Counts = Record<string, number>

const SKIP = new Set(['id', 'blockType', 'blockName', 'createdAt', 'updatedAt', '_status', 'translateToFrench', 'slug'])

/** Whether a value holds real content (text, list entries, a relation, rich text with words). */
const filled = (v: unknown): boolean => {
  if (v == null || typeof v === 'boolean') return false
  if (typeof v === 'string') return v.trim() !== ''
  if (typeof v === 'number') return true
  if (Array.isArray(v)) return v.some(filled)
  if (typeof v === 'object') {
    const o = v as Record<string, unknown>
    if ('root' in o) return /"text":"\s*[^"\s]/.test(JSON.stringify(o.root))
    return Object.entries(o).some(([k, x]) => !SKIP.has(k) && filled(x))
  }
  return false
}

/** Counts the translatable fields that hold content, per language (document fetched with locale=all). */
const countFilled = (doc: unknown, codes: string[]): Counts => {
  const counts: Counts = Object.fromEntries(codes.map((c) => [c, 0]))
  const isLocaleMap = (v: unknown): v is Record<string, unknown> =>
    !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length > 0 && Object.keys(v).every((k) => codes.includes(k))
  const walk = (v: unknown) => {
    if (isLocaleMap(v)) {
      for (const c of codes) if (filled(v[c])) counts[c]++
    } else if (Array.isArray(v)) {
      v.forEach(walk)
    } else if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v)) if (!SKIP.has(k) && !k.endsWith('Html')) walk(x)
    }
  }
  walk(doc)
  return counts
}

/** Big language tabs at the top of every translatable document, with a hint when a language is empty or incomplete. */
export const LocaleSwitcher = () => {
  const { config } = useConfig()
  const { id, collectionSlug, globalSlug, lastUpdateTime } = useDocumentInfo()
  const locale = useLocale()
  const router = useRouter()
  const { startRouteTransition } = useRouteTransition()
  const [counts, setCounts] = useState<Counts | null>(null)
  const locales = config.localization ? config.localization.locales : []
  const codes = locales.map((l) => l.code)
  const defaultLocale = config.localization ? config.localization.defaultLocale : undefined

  useEffect(() => {
    const base = `${config.serverURL}${config.routes.api}`
    const url = globalSlug ? `${base}/globals/${globalSlug}` : id ? `${base}/${collectionSlug}/${id}` : null
    if (!url) return setCounts(null)
    fetch(`${url}?locale=all&depth=0&draft=true`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((doc) => setCounts(doc ? countFilled(doc, codes) : null))
      .catch(() => setCounts(null))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, collectionSlug, globalSlug, lastUpdateTime])

  function switchTo(code: string) {
    const params = new URLSearchParams(window.location.search)
    params.set('locale', code)
    startRouteTransition(() => router.push(`?${params.toString()}`))
  }

  // New documents always start in the main language, even if the last document was edited in French.
  const isCreate = !id && !globalSlug
  useEffect(() => {
    if (isCreate && defaultLocale && locale.code !== defaultLocale) switchTo(defaultLocale)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCreate, locale.code])

  if (locales.length < 2) return null
  const max = counts ? Math.max(...Object.values(counts)) : 0

  const status = (code: string) => {
    if (isCreate) return code === defaultLocale ? 'Zuerst hier erfassen und speichern' : 'Nach dem ersten Speichern'
    if (!counts) return ''
    if (counts[code] === 0) return 'Noch kein Inhalt'
    if (counts[code] < max) return `Unvollständig: ${counts[code]} von ${max} Feldern`
    return 'Vollständig'
  }
  const tone = (code: string) => (!counts ? '' : counts[code] === 0 ? 'empty' : counts[code] < max ? 'partial' : 'done')

  return (
    <div className="locale-switcher" role="tablist" aria-label="Sprache bearbeiten">
      <span className="locale-switcher__intro">Du bearbeitest:</span>
      {locales.map((l) => {
        const active = l.code === locale.code
        const label = typeof l.label === 'string' ? l.label : l.code.toUpperCase()
        return (
          <button
            key={l.code}
            type="button"
            role="tab"
            aria-selected={active}
            className={`locale-switcher__tab ${active ? 'is-active' : ''} is-${tone(l.code)}`}
            onClick={() => !active && switchTo(l.code)}
          >
            <span className="locale-switcher__code">{l.code.toUpperCase()}</span>
            <span className="locale-switcher__label">{label}</span>
            <span className="locale-switcher__status">{status(l.code)}</span>
          </button>
        )
      })}
    </div>
  )
}
