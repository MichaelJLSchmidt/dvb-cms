// @ts-check
/**
 * Sample content for the block previews in the CMS («Block hinzufügen»). Uses the real blocks of
 * the seeded pages where they exist, and short sample texts with drawn stand-in pictures elsewhere.
 * Used by scripts/block-previews.mjs only; nothing here reaches the public site.
 */

/** A stand-in picture: amber light on paper, drawn as SVG. @param {number} hue @param {string} [label] */
const picture = (hue, label = '') => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900"><defs><radialGradient id="g" cx="${30 + hue}%" cy="70%" r="80%"><stop offset="0" stop-color="#f2622e"/><stop offset=".35" stop-color="#ff9a1f"/><stop offset=".7" stop-color="#ffd49a"/><stop offset="1" stop-color="#efece5"/></radialGradient></defs><rect width="1200" height="900" fill="url(#g)"/><path d="M0 640 L380 420 L620 560 L1200 260" fill="none" stroke="#f7f5f0" stroke-width="6"/><text x="60" y="840" font-family="monospace" font-size="34" fill="#0f1b24" opacity=".6">${label}</text></svg>`
  const url = `data:image/svg+xml,${encodeURIComponent(svg)}`
  return { url, wide: url, alt: label, width: 1200, height: 900 }
}

/**
 * @param {import('../src/lib/content.js').Content} content
 * @returns {Record<string, { block: Record<string, any>, zone?: 'dark' }>}
 */
export const blockSamples = (content) => {
  const pages = content.locale('de').pages
  /** @param {string} path @param {string} type */
  const real = (path, type) => pages.find((p) => p.path === path)?.layout.find((b) => b.blockType === type)
  const pick = /** @type {(type: string, ...paths: string[]) => Record<string, any>} */ (
    (type, ...paths) => paths.map((p) => real(p, type)).find(Boolean) ?? { blockType: type }
  )
  const rich = '<p>Wir begleiten Verwaltungen und Unternehmen von der ersten Idee bis zum sicheren Betrieb.</p><ul><li>Analyse und Konzept</li><li>Entwicklung und Einführung</li><li>Betrieb und Support</li></ul>'
  return {
    hero: { block: pick('hero', '') },
    text: { block: { blockType: 'text', heading: 'Thema. Aussage.', bodyHtml: `${rich}<p>Der Text steht neben dem Titel und darf beliebig lang sein.</p>` } },
    split: {
      block: { blockType: 'split', eyebrow: 'Leistungen', heading: 'Das Problem. Unsere Antwort.', bodyHtml: rich, image: picture(10, 'Bild'), link: { label: 'Mehr erfahren', href: '#' } },
    },
    media: { block: { blockType: 'media', image: picture(0, 'Bild über die ganze Breite'), caption: 'Bildlegende' } },
    gallery: {
      block: {
        blockType: 'gallery',
        heading: 'Einblicke. Aus dem Projekt.',
        display: 'slider',
        items: [1, 2, 3, 4].map((i) => ({ image: picture(i * 12, `Bild ${i}`), caption: `Bildlegende ${i}` })),
      },
    },
    video: { block: { blockType: 'video', heading: 'Im Film. So arbeiten wir.', url: 'https://www.youtube.com/watch?v=aaaaaaaaaaa', caption: 'Video, lädt erst beim Klick' } },
    quote: {
      block: { blockType: 'quote', quote: 'Mit DV Bern haben wir einen Partner, der unsere Sprache spricht und Lösungen liefert, die funktionieren.', author: 'Vorname Name', role: 'Leiterin Digitalisierung, Kanton' },
    },
    cardGrid: { block: pick('cardGrid', '') },
    feature: { block: pick('feature', '') },
    numbered: { block: pick('numbered', '') },
    stats: { block: pick('stats', '', 'ueber-uns') },
    faq: { block: pick('faq', '') },
    story: { block: pick('story', ''), zone: 'dark' },
    logos: { block: pick('logos', '') },
    reference: {
      block: {
        blockType: 'reference',
        customer: 'Kanton Bern',
        quote: 'Die Zusammenarbeit war partnerschaftlich, verlässlich und schnell.',
        author: 'Projektleitung, Kanton Bern',
        bodyHtml: '<p>Was wir gemeinsam umgesetzt haben, in zwei, drei Sätzen.</p>',
      },
    },
    posts: { block: { ...pick('posts', '', 'insights'), limit: 3, showFilter: false } },
    jobList: { block: pick('jobList', 'karriere', 'karriere/jobs') },
    jobTeaser: { block: pick('jobTeaser', '') },
    teamGrid: { block: pick('teamGrid', 'ueber-uns/team') },
    contact: { block: pick('contact', 'kontakt') },
    contacts: { block: pick('contacts', 'support') },
    form: { block: pick('form', 'kontakt') },
    downloads: {
      block: {
        blockType: 'downloads',
        eyebrow: 'Downloads',
        heading: 'Zum Mitnehmen.',
        files: [
          { url: '#', title: 'Factsheet kiBon', description: 'Alle Funktionen auf zwei Seiten', filename: 'factsheet.pdf', size: 820000, type: 'PDF' },
          { url: '#', title: 'Referenzliste', description: 'Projekte und Kunden', filename: 'referenzen.pdf', size: 1400000, type: 'PDF' },
          { url: '#', title: 'Preisblatt', description: null, filename: 'preise.xlsx', size: 42000, type: 'XLSX' },
        ],
      },
    },
    cta: { block: pick('cta', '') },
  }
}
