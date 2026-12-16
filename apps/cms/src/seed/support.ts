/**
 * Support page, from the crawled dvbern.ch/de/support and /fr/aide (content/pages). It is the
 * most important page in the menu: highlighted as the button in the header.
 */
import type { Payload } from 'payload'
import { overlay } from './homepage'

const REMOTE = 'https://get.teamviewer.com/dvbv11'
const HOURS_DAY = 'Montag bis Freitag, 8.00–12.00 und 13.00–17.00 Uhr'
const HEURES_JOUR = 'Du lundi au vendredi, 8h00–12h00 et 13h00–17h00'

export const supportDe = {
  title: 'Support',
  path: 'support',
  showInNav: true,
  navOrder: 5,
  navHighlight: true,
  meta: {
    title: 'Support – DV Bern',
    description:
      'Sie brauchen den DV Bern Support? Unsere Support-Teams sind für Sie da und helfen bei Fragen und Problemen weiter.',
  },
  layout: [
    {
      blockType: 'hero',
      eyebrow: 'Support',
      heading: 'Support. Wir sind für Sie da.',
      lead: 'Von Montag bis Freitag erreichen Sie unsere Support-Teams direkt: per Telefon, E-Mail oder Fernwartung. Wählen Sie unten Ihr Produkt.',
      primary: { label: 'Ticket erfassen', href: 'https://www.dvbern.ch/de/ticketing' },
      secondary: { label: 'Fernwartung starten', href: REMOTE },
      tags: 'Service Desk, Fernwartung, kiBon, CR-Business, kitAdmin',
      variant: 'dawn',
    },
    {
      blockType: 'contacts',
      eyebrow: 'Ansprechstellen',
      heading: 'Ihr Produkt. Ihr Support-Team.',
      lead: 'Jedes Produkt hat sein eigenes Team, das Ihre Fachsprache spricht.',
      anchor: 'teams',
      items: [
        {
          name: 'IT-Services',
          anchor: 'it-services',
          text: 'Unser Service Desk hilft bei Fragen und Störungen rund um Arbeitsplatz, Cloud, Vor-Ort-Support, Security und Kommunikation.',
          hours: 'Montag bis Freitag, 7.30–17.30 Uhr durchgehend',
          phone: '+41 31 378 24 22',
          email: 'service.desk@dvbern.ch',
          links: [
            { label: 'Fernwartung starten', href: REMOTE },
            { label: 'Ticket erfassen', href: 'https://www.dvbern.ch/de/ticketing' },
          ],
        },
        {
          name: 'CR-Business',
          anchor: 'cr-business',
          text: 'Wir arbeiten eng mit unseren Kunden, den Handelsregisterämtern, zusammen und helfen bei technischen, fachlichen und allgemeinen Anliegen.',
          hours: 'Montag bis Freitag, 7.30–17.00 Uhr durchgehend',
          phone: '+41 31 378 24 26',
          email: 'support.crbusiness@dvbern.ch',
          links: [
            {
              label: 'Wartungsfenster',
              href: 'https://www.dvbern.ch/de/support/crb-wartungsfenster',
            },
          ],
        },
        {
          name: 'kitAdmin',
          anchor: 'kitadmin',
          text: 'Für technische und organisatorische Fragen rund um die Kinderbetreuung, mit viel Know-how aus der Branche.',
          hours: HOURS_DAY,
          phone: '+41 31 378 24 36',
          email: 'support@kitadmin.ch',
          links: [{ label: 'Fernwartung starten', href: REMOTE }],
        },
        {
          name: 'ConTracker',
          anchor: 'contracker',
          text: 'Unser eProcurement-Team hilft bei fachlichen und technischen Fragen zu ConTracker, mit langjährigem Know-how im Vertragsmanagement.',
          hours: HOURS_DAY,
          phone: '+41 31 378 24 19',
          email: 'eProcurement@dvbern.ch',
        },
        {
          name: 'DecisionAdvisor',
          anchor: 'decisionadvisor',
          text: 'Unser eProcurement-Team hilft bei fachlichen und technischen Fragen zu DecisionAdvisor, mit langjährigem Know-how im Beschaffungswesen.',
          hours: HOURS_DAY,
          phone: '+41 31 378 24 19',
          email: 'eProcurement@dvbern.ch',
          links: [{ label: 'decisionadvisor.ch', href: 'https://decisionadvisor.ch/' }],
        },
        {
          name: 'kiBon',
          anchor: 'kibon',
          text: 'Für technische Fragen zum Betreuungsgutscheinsystem kiBon, für die verantwortlichen Stellen der Kantone (gemäss Vertrag).',
          hours: 'Montag bis Freitag, 8.00–12.00 und 13.00–16.30 Uhr',
          phone: '+41 31 378 24 33',
          email: 'support@kibon.ch',
          note: 'Sie stellen einen Antrag? Bitte wenden Sie sich an die zuständige Stelle Ihrer Gemeinde oder Ihres Kantons.',
          links: [{ label: 'Fernwartung starten', href: REMOTE }],
        },
      ],
    },
    {
      blockType: 'cta',
      eyebrow: 'Sicherheit',
      heading: 'Sicherheitsvorfall? Melden Sie ihn sofort.',
      text: 'Vermuten Sie, dass eines unserer Produkte oder Services gefährdet ist? Melden Sie es uns umgehend. Herzlichen Dank!',
      link: { label: 'Vorfall melden', href: 'mailto:datenschutz@dvbern.ch' },
    },
  ],
}

/** French, block by block in the same order (only localized fields). */
export const supportFr = {
  title: 'Aide',
  path: 'aide',
  meta: {
    title: 'Aide – DV Bern',
    description:
      'Vous avez besoin du support de DV Bern ? Nos équipes d’assistance sont là pour répondre à vos questions et résoudre vos problèmes.',
  },
  layout: [
    {
      eyebrow: 'Aide',
      heading: 'Aide. Nous sommes là pour vous.',
      lead: 'Du lundi au vendredi, nos équipes d’assistance vous répondent directement : par téléphone, par e-mail ou à distance. Choisissez votre produit ci-dessous.',
      primary: {
        label: 'Créer un ticket',
        href: 'https://www.dvbern.ch/fr/aide/it-services-tab/382',
      },
      secondary: { label: 'Soutien à distance', href: REMOTE },
      tags: 'Service Desk, À distance, kiBon, CR-Business, kitAdmin',
    },
    {
      eyebrow: 'Interlocuteurs',
      heading: 'Votre produit. Votre équipe d’assistance.',
      lead: 'Chaque produit a sa propre équipe, qui parle votre langue métier.',
      items: [
        {
          text: 'Notre Service Desk vous aide pour toute question ou panne concernant le poste de travail, le cloud, l’assistance sur site, la sécurité et la communication.',
          hours: 'Du lundi au vendredi, 7h30–17h30 sans interruption',
          links: [
            { label: 'Soutien à distance', href: REMOTE },
            { label: 'Créer un ticket', href: 'https://www.dvbern.ch/fr/aide/it-services-tab/382' },
          ],
        },
        {
          text: 'Nous travaillons en contact étroit avec notre clientèle, les offices du registre du commerce, et répondons à toute question technique, métier ou générale.',
          hours: 'Du lundi au vendredi, 7h30–17h00 sans interruption',
          links: [
            {
              label: 'Disponibilité',
              href: 'https://www.dvbern.ch/fr/aide/crb-fenetre-de-maintenance',
            },
          ],
        },
        {
          text: 'Pour vos questions techniques et organisationnelles dans le domaine de la garde d’enfants, avec un grand savoir-faire du secteur.',
          hours: HEURES_JOUR,
          links: [{ label: 'Soutien à distance', href: REMOTE }],
        },
        {
          text: 'Notre équipe eProcurement répond à vos questions métier et techniques sur ConTracker, avec un savoir-faire de longue date en gestion des contrats.',
          hours: HEURES_JOUR,
        },
        {
          text: 'Notre équipe eProcurement répond à vos questions métier et techniques sur DecisionAdvisor, avec un savoir-faire de longue date dans les marchés publics.',
          hours: HEURES_JOUR,
          links: [{ label: 'decisionadvisor.ch', href: 'https://decisionadvisor.ch/' }],
        },
        {
          text: 'Pour les questions techniques sur le système de bons de garde kiBon, à l’intention des services responsables des cantons (selon contrat).',
          hours: 'Du lundi au vendredi, 8h00–12h00 et 13h00–16h30',
          note: 'Vous déposez une demande ? Veuillez vous adresser au service responsable de votre commune ou de votre canton.',
          links: [{ label: 'Soutien à distance', href: REMOTE }],
        },
      ],
    },
    {
      eyebrow: 'Sécurité',
      heading: 'Incident de sécurité ? Signalez-le immédiatement.',
      text: 'Vous pensez qu’un de nos produits ou services est menacé ? Signalez-le-nous sans attendre. Merci beaucoup !',
      link: { label: 'Signaler un incident', href: 'mailto:datenschutz@dvbern.ch' },
    },
  ],
}

/**
 * Creates the support page once (also on databases seeded before it existed) and points the
 * site's support contact to the service desk. Does nothing when a page at «support» exists.
 */
export const ensureSupportPage = async (payload: Payload) => {
  const ctx = { skipTranslate: true }
  const existing = await payload.count({
    collection: 'pages',
    where: { path: { equals: 'support' } },
    locale: 'de',
  })
  if (existing.totalDocs) return

  const de = await payload.create({
    collection: 'pages',
    locale: 'de',
    context: ctx,
    data: { ...supportDe, _status: 'published' } as never,
  })
  await payload.update({
    collection: 'pages',
    id: de.id,
    locale: 'fr',
    context: ctx,
    data: {
      ...supportFr,
      layout: overlay(de.layout, supportFr.layout),
      _status: 'published',
    } as never,
  })

  const site = await payload.findGlobal({ slug: 'site', depth: 0 })
  await payload.updateGlobal({
    slug: 'site',
    context: { skipRebuild: true },
    data: {
      contact: { ...site.contact, supportPhone: '+41 31 378 24 22', supportUrl: '/de/support' },
    },
  })
  payload.logger.info('Support page created.')
}
