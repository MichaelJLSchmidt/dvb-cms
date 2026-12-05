import { DeepLClient } from 'deepl-node'

const KEEP = 'keep'

const escapeXml = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const unescapeXml = (text: string): string =>
  text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Translates German texts to French. Glossary terms are wrapped in <keep> tags,
 * which DeepL is told to leave untouched, so product names stay as they are.
 */
export const translateDeToFr = async (texts: string[], glossary: string[]): Promise<string[]> => {
  const apiKey = process.env.DEEPL_API_KEY
  if (texts.length === 0) return []
  // Local testing without a key: DEEPL_API_KEY=fake marks texts instead of translating them.
  if (apiKey === 'fake') return texts.map((t) => `[FR] ${t}`)
  if (!apiKey) throw new Error('DEEPL_API_KEY fehlt')

  const terms = [...new Set(glossary.map((t) => t.trim()).filter(Boolean))].sort((a, b) => b.length - a.length)
  const pattern = terms.length
    ? new RegExp(`(?<![\\p{L}\\p{N}])(${terms.map(escapeRegExp).join('|')})(?![\\p{L}\\p{N}])`, 'gu')
    : null

  const prepared = texts.map((text) => {
    const escaped = escapeXml(text)
    return pattern ? escaped.replace(pattern, `<${KEEP}>$1</${KEEP}>`) : escaped
  })

  const client = new DeepLClient(apiKey)
  const results = await client.translateText(prepared, 'de', 'fr', {
    tagHandling: 'xml',
    ignoreTags: [KEEP],
    formality: 'prefer_less',
  })

  return results.map((r) => unescapeXml(r.text.replace(new RegExp(`</?${KEEP}>`, 'g'), '')))
}
