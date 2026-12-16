import type { PayloadRequest } from 'payload'

/**
 * Page templates: a new page starts with the blocks its kind of page needs, filled with
 * placeholder text that says what goes where. Chosen once, when the page is created.
 */

type Row = Record<string, unknown> & { blockType: string }

/** Minimal Lexical document: one paragraph per string. */
const rich = (...paragraphs: string[]) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      textFormat: 0,
      textStyle: '',
      children: [{ type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 }],
    })),
  },
})

const cta: Row = {
  blockType: 'cta',
  eyebrow: 'Kontakt',
  heading: 'Neugierig geworden? Reden wir.',
  text: 'Ein Satz, der zum Gespräch einlädt.',
  link: { label: 'Kontakt aufnehmen', href: '/de/kontakt' },
}

export const PAGE_TEMPLATES = [
  { label: 'Leer', value: 'empty' },
  { label: 'Standardseite (Einstieg, Text, Abschluss)', value: 'standard' },
  { label: 'Leistung (Einstieg, Text mit Bild, Kacheln, Vorteile, Referenzen, Kontakt)', value: 'service' },
  { label: 'Kampagne / Landingpage (Einstieg, Zahlen, Schwerpunkt, Logos, FAQ, Formular)', value: 'campaign' },
  { label: 'Übersicht Beiträge (Insights)', value: 'insights' },
  { label: 'Rechtliches (nur Text)', value: 'legal' },
] as const

type Template = (typeof PAGE_TEMPLATES)[number]['value']

/** Layout for a template. Required pictures and forms use the first ones in the CMS as stand-ins. */
export const templateLayout = async (template: Template, title: string, req: PayloadRequest): Promise<Row[]> => {
  const first = async (collection: 'media' | 'forms') =>
    (await req.payload.find({ collection, limit: 1, depth: 0, req })).docs[0]?.id
  const hero = (variant: 'dawn' | 'night' | 'paper', eyebrow: string): Row => ({
    blockType: 'hero',
    variant,
    eyebrow,
    heading: `${title}. Was diese Seite verspricht.`,
    lead: 'Ein, zwei Sätze, die sagen, worum es geht und für wen.',
  })

  switch (template) {
    case 'standard':
      return [
        hero('paper', 'Rubrik'),
        { blockType: 'text', heading: 'Thema. Aussage.', body: rich('Hier steht der Haupttext der Seite.') },
        cta,
      ]
    case 'service':
      return [
        { ...hero('dawn', 'Leistungen'), primary: { label: 'Kontakt aufnehmen', href: '/de/kontakt' } },
        {
          blockType: 'split',
          eyebrow: 'Worum es geht',
          heading: 'Das Problem. Unsere Antwort.',
          body: rich('Was die Leistung für die Kundin, den Kunden löst. Zwei, drei kurze Absätze.'),
          image: await first('media'),
          imageSide: 'right',
        },
        {
          blockType: 'cardGrid',
          eyebrow: 'Angebot',
          heading: 'Was dazugehört. In drei Teilen.',
          cards: [
            { title: 'Teil eins', text: 'Kurz beschreiben.', art: 'rings' },
            { title: 'Teil zwei', text: 'Kurz beschreiben.', art: 'bars' },
            { title: 'Teil drei', text: 'Kurz beschreiben.', art: 'nodes' },
          ],
        },
        {
          blockType: 'numbered',
          eyebrow: 'Ihre Vorteile',
          heading: 'Warum mit uns.',
          items: [{ title: 'Vorteil eins' }, { title: 'Vorteil zwei' }, { title: 'Vorteil drei' }],
        },
        { blockType: 'posts', eyebrow: 'Referenzen', heading: 'Aus der Praxis.', categories: ['referenz'], limit: 3 },
        { blockType: 'contact', heading: 'Fragen? Wir sind da.', text: 'Ansprechperson auswählen.' },
        cta,
      ]
    case 'campaign': {
      const form = await first('forms')
      return [
        { ...hero('night', 'Kampagne'), primary: { label: 'Jetzt anfragen', href: '#anfrage' } },
        {
          blockType: 'stats',
          heading: 'Wirkung. In Zahlen.',
          items: [
            { value: '50', label: 'Jahre' },
            { value: '200+', label: 'Mitarbeitende' },
            { value: '1', label: 'Ziel' },
          ],
        },
        { blockType: 'feature', eyebrow: 'Fokus', heading: 'Der Kern. In einem Satz.', text: 'Das Versprechen der Kampagne.', art: 'wave' },
        { blockType: 'logos', heading: 'Vertrauen auf DV Bern', items: [{ name: 'Kunde A' }, { name: 'Kunde B' }, { name: 'Kunde C' }] },
        {
          blockType: 'faq',
          heading: 'Häufige Fragen.',
          items: [{ question: 'Erste Frage?', answer: 'Kurze Antwort.' }, { question: 'Zweite Frage?', answer: 'Kurze Antwort.' }],
        },
        ...(form ? [{ blockType: 'form', anchor: 'anfrage', heading: 'Anfrage. Wir melden uns.', form } as Row] : []),
      ]
    }
    case 'insights':
      return [
        hero('paper', 'Insights'),
        { blockType: 'posts', heading: 'Neuigkeiten. Projekte. Wissen.', limit: 0, showFilter: true },
        cta,
      ]
    case 'legal':
      return [{ blockType: 'text', heading: title, body: rich('Rechtstext hier einfügen.') }]
    default:
      return []
  }
}
