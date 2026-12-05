import { APIError } from 'payload'
import type { CollectionAfterChangeHook, CollectionSlug, Field, PayloadRequest } from 'payload'
import { translateDeToFr } from '../lib/deepl'
import { slugify } from '../fields/slug'

type Data = Record<string, unknown>
type TextRef = { get: () => string; set: (value: string) => void }

/** Localized fields that hold URLs or ids, not prose. */
const NOT_TRANSLATED = new Set(['slug', 'path', 'anchor', 'href'])

const isObject = (value: unknown): value is Data => typeof value === 'object' && value !== null

/** Collects every text node of a Lexical editor state. */
const lexicalTextRefs = (node: unknown, refs: TextRef[]): void => {
  if (!isObject(node)) return
  if (node.type === 'text' && typeof node.text === 'string' && node.text.trim()) {
    refs.push({ get: () => node.text as string, set: (v) => (node.text = v) })
  }
  const children = isObject(node.root) ? [node.root] : Array.isArray(node.children) ? node.children : []
  children.forEach((child) => lexicalTextRefs(child, refs))
}

/** Walks the field config next to the data and collects all localized texts. */
const collectRefs = (fields: Field[], data: Data, refs: TextRef[], insideLocalized = false): void => {
  for (const field of fields) {
    if (!('name' in field)) {
      if ('fields' in field) collectRefs(field.fields, data, refs, insideLocalized)
      if (field.type === 'tabs') field.tabs.forEach((tab) => collectRefs(tab.fields, data, refs, insideLocalized))
      continue
    }
    const localized = insideLocalized || Boolean('localized' in field && field.localized)
    const value = data[field.name]
    if (NOT_TRANSLATED.has(field.name) || value === null || value === undefined) continue

    if ((field.type === 'text' || field.type === 'textarea') && localized && typeof value === 'string' && value.trim()) {
      refs.push({ get: () => data[field.name] as string, set: (v) => (data[field.name] = v) })
    } else if (field.type === 'richText' && localized) {
      lexicalTextRefs(value, refs)
    } else if (field.type === 'group' && isObject(value)) {
      collectRefs(field.fields, value, refs, localized)
    } else if (field.type === 'array' && Array.isArray(value)) {
      value.forEach((row) => isObject(row) && collectRefs(field.fields, row, refs, localized))
    } else if (field.type === 'blocks' && Array.isArray(value)) {
      value.forEach((row) => {
        if (!isObject(row)) return
        const block = field.blocks.find((b) => b.slug === row.blockType)
        if (block) collectRefs(block.fields, row, refs, localized)
      })
    }
  }
}

const glossaryTerms = async (req: PayloadRequest): Promise<string[]> => {
  const glossary = await req.payload.findGlobal({ slug: 'glossary', depth: 0, req })
  return (glossary.terms ?? []).map((row) => row.term).filter(Boolean)
}

/**
 * When "Auf Französisch übersetzen" is ticked, translates all localized fields
 * of the German version with DeepL and saves them as the French version.
 */
export const translateToFrench: CollectionAfterChangeHook = async ({ doc, collection, req, context }) => {
  if (!doc.translateToFrench || context.skipTranslate) return doc

  const slug = collection.slug as CollectionSlug
  const german = (await req.payload.findByID({
    collection: slug,
    id: doc.id,
    locale: 'de',
    fallbackLocale: false,
    draft: true,
    depth: 0,
    req,
  })) as unknown as Data

  const french: Data = structuredClone(german)
  delete french.id
  delete french.createdAt
  delete french.updatedAt
  const refs: TextRef[] = []
  collectRefs(collection.fields, french, refs)

  let translated: string[]
  try {
    translated = await translateDeToFr(refs.map((r) => r.get()), await glossaryTerms(req))
  } catch (error) {
    req.payload.logger.error(error)
    throw new APIError(
      `Übersetzung fehlgeschlagen (${(error as Error).message}). Häkchen «Auf Französisch übersetzen» entfernen und erneut speichern.`,
      502,
      undefined,
      true,
    )
  }
  refs.forEach((ref, i) => ref.set(translated[i]))

  const titleField = collection.admin?.useAsTitle
  if (titleField && typeof french[titleField] === 'string' && 'slug' in german) {
    french.slug = slugify(french[titleField] as string)
  }

  await req.payload.update({
    collection: slug,
    id: doc.id,
    locale: 'fr',
    data: { ...french, translateToFrench: false },
    draft: doc._status !== 'published',
    context: { skipTranslate: true },
    req,
  })
  return { ...doc, translateToFrench: false }
}

export const translateCheckbox: Field = {
  name: 'translateToFrench',
  label: 'Beim Speichern auf Französisch übersetzen',
  type: 'checkbox',
  defaultValue: false,
  admin: {
    position: 'sidebar',
    description: 'Übersetzt alle Texte mit DeepL. Begriffe aus dem Glossar bleiben unverändert. Danach die französische Version prüfen.',
  },
}
