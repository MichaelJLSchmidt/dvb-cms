/**
 * French texts for the starter pages. They were seeded as copies of the German blocks, to be
 * translated by DeepL on the next save; where that has not happened yet, these texts fill in.
 */
import type { Payload } from 'payload'
import { overlay } from './homepage'

/** German path → French blocks, in the same order as the German layout (localized fields only). */
const FRENCH_LAYOUTS: Record<string, unknown[]> = {
  karriere: [
    {
      eyebrow: 'Carrière',
      heading:
        'Ce qui sera possible demain dans le numérique, nous le façonnons aujourd’hui. Avec toi.',
      lead: 'La technologie change le monde. Nous accompagnons ce changement, et peut-être bientôt avec toi.',
      primary: { label: 'Postes vacants', href: '/fr/carriere/postes-vacants' },
    },
    { heading: 'Postes vacants' },
    {
      heading: 'Pas de poste qui te corresponde ?',
      text: 'Envoie-nous ta candidature spontanée.',
      link: { label: 'Nous contacter', href: '/fr/contact' },
    },
  ],
  'karriere/jobs': [{ heading: 'Postes vacants' }],
  'ueber-uns/team': [{ eyebrow: 'À propos', heading: 'Les personnes derrière Digital Value.' }, {}],
  kontakt: [{ heading: 'Parlons-en.', text: 'Nous nous réjouissons de ton message.' }],
}

type Block = { heading?: string | null }

/** Fills in French where a starter page still shows the German heading. */
export const translateStarterPages = async (payload: Payload) => {
  const ctx = { skipTranslate: true }
  for (const [path, french] of Object.entries(FRENCH_LAYOUTS)) {
    const { docs } = await payload.find({
      collection: 'pages',
      where: { path: { equals: path } },
      locale: 'de',
      depth: 0,
      limit: 1,
    })
    const page = docs[0]
    if (!page?.layout?.length) continue
    const fr = await payload.findByID({
      collection: 'pages',
      id: page.id,
      locale: 'fr',
      fallbackLocale: false,
      depth: 0,
    })
    const deHeading = (page.layout[0] as Block).heading
    const frHeading = (fr.layout?.[0] as Block | undefined)?.heading
    if (frHeading && frHeading !== deHeading) continue
    if (page.layout.length !== french.length) continue
    await payload.update({
      collection: 'pages',
      id: page.id,
      locale: 'fr',
      context: ctx,
      data: { layout: overlay(fr.layout ?? page.layout, french), _status: 'published' } as never,
    })
    payload.logger.info(`French texts added to «${path}».`)
  }
}
