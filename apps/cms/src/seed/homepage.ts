/**
 * Home page in the structure of art direction v3 «Bernstein» (docs/art-direction/README.md),
 * with DV Bern content from the crawled inventory (/content). German and French are listed
 * block by block in the same order; French only carries the localized fields.
 */
import type { Payload } from 'payload'

const SERVICES = 'https://www.dvbern.ch'

export const homeDe = [
  {
    blockType: 'hero',
    eyebrow: 'Digital Consulting · Software · IT-Services',
    heading: 'Digital Value. Für ein neues Morgen.',
    lead: 'Wir beraten, entwickeln und betreiben, seit fast 50 Jahren aus Bern. Für Verwaltungen, Sozialversicherungen und Unternehmen, die digital vorankommen wollen.',
    primary: { label: 'Kontakt aufnehmen', href: '/de/kontakt' },
    secondary: { label: 'Offene Stellen', href: '/de/karriere/jobs' },
    tags: 'Bern, ISO 27001, 200+ Mitarbeitende, E-Government, KI',
    variant: 'dawn',
  },
  {
    blockType: 'logos',
    heading: 'Vertrauen auf DV Bern',
    items: [
      { name: 'Kanton Bern' },
      { name: 'Stadt Bern' },
      { name: 'Stadt Luzern' },
      { name: 'Kanton Appenzell Ausserrhoden' },
      { name: 'Ausgleichskasse des Kantons Bern' },
      { name: 'WORKCONTROL Suisse AG' },
    ],
  },
  {
    blockType: 'stats',
    items: [
      { value: '49', label: 'Jahre Digital Value' },
      { value: '200+', label: 'Mitarbeitende' },
      { value: 'ISO 27001', label: 'zertifizierte IT-Services' },
      { value: '3', label: 'Bereiche aus einer Hand' },
    ],
  },
  {
    blockType: 'cardGrid',
    eyebrow: 'Leistungen',
    heading: 'Drei Bereiche. Ein Anspruch.',
    lead: 'Von der Strategie über die Software bis zum Betrieb: alles aus einer Hand, unabhängig und massgeschneidert.',
    cards: [
      {
        title: 'Digital Consulting',
        text: 'Strategie, Digitalisierung, digitale Transformation und künstliche Intelligenz. Wir bringen Licht ins Dunkel und begleiten Sie auf Ihrem Weg.',
        href: `${SERVICES}/de/digital-consulting`,
        art: 'rings',
      },
      {
        title: 'Softwareentwicklung',
        text: 'Sie haben eine Business-Idee, wir entwickeln die passende Software: von der Analyse über Konzeption und Visualisierung bis zum Sorglos-Paket.',
        href: `${SERVICES}/de/softwareentwicklung`,
        art: 'bars',
      },
      {
        title: 'IT-Services',
        text: 'Consult, Workplace, Cloud, Vor-Ort-Support sowie Security & Kommunikation. ISO 27001 zertifiziert, damit Ihre Geschäftsprozesse laufen.',
        href: `${SERVICES}/de/it-services`,
        art: 'nodes',
      },
    ],
  },
  {
    blockType: 'story',
    eyebrow: 'Vorgehen',
    heading: 'Vom Bedarf zum Betrieb. Mit einem Partner.',
    lead: 'Wir begleiten Vorhaben von der ersten Frage bis zum sicheren Betrieb, mit denselben Menschen über alle Phasen.',
    steps: [
      { title: 'Verstehen', text: 'Wir klären mit Ihnen Ziele, Abläufe und Rahmenbedingungen.', nodes: 'Ziele, Prozesse, Gesetz' },
      { title: 'Entwickeln', text: 'Unsere Teams bauen Software, die sich in Ihre Landschaft fügt.', nodes: 'Fachanwendung, Schnittstellen, Daten' },
      { title: 'Betreiben', text: 'Wir betreiben Ihre Systeme sicher, ISO 27001 zertifiziert, in der Schweiz.', nodes: 'Hosting, Sicherheit, Support' },
      { title: 'Weiterdenken', text: 'Mit KI und neuen Ideen entwickeln wir Ihre Lösungen gemeinsam weiter.', nodes: 'KI, Automatisierung, Analyse' },
    ],
  },
  {
    blockType: 'feature',
    eyebrow: 'Künstliche Intelligenz',
    heading: 'KI mit Augenmass. Dort, wo sie wirklich entlastet.',
    text: 'Wir setzen künstliche Intelligenz ein, wo sie messbar hilft: etwa bei WORKCONTROL Suisse, wo eine neue Plattform Kundenanfragen kategorisiert und automatisiert. Von der Strategie bis zum sicheren Betrieb.',
    link: { label: 'KI-Beratung entdecken', href: `${SERVICES}/de/digital-consulting#kunstliche-intelligenz` },
    art: 'wave',
    tone: 'dark',
  },
  {
    blockType: 'numbered',
    eyebrow: 'Für wen wir arbeiten',
    heading: 'Branchen. Wo unsere Software den Alltag trägt.',
    lead: 'Viele unserer Fachlösungen laufen seit Jahren bei Kantonen, Gemeinden und Sozialversicherungen.',
    items: [
      {
        title: 'Kantone & Gemeinden',
        text: 'Steuerveranlagung, Handelsregister und Betreuungsgutscheine: Fachlösungen, auf die sich Verwaltungen seit Jahren verlassen.',
        art: 'nodes',
      },
      { title: 'Sozialversicherungen', text: 'Berechnung und Auszahlung von AHV- und IV-Leistungen der 1. Säule für Ausgleichskassen.', art: 'wave' },
      {
        title: 'Bildung & Betreuung',
        text: 'kiBon für Betreuungsgutscheine, kiBon Stip für Stipendien, eSAD für schulärztliche Dossiers und kitAdmin für Kitas.',
        art: 'rings',
      },
      { title: 'Bau & Beschaffung', text: 'DAHochbau für Bauvergaben und DecisionAdvisor für Ausschreibungen, inklusive Mini-Tender.', art: 'steps' },
      {
        title: 'Unternehmen',
        text: 'IT-Services vom Arbeitsplatz bis in die Cloud, Vertragsmanagement mit ConTracker und KI im Kundenservice.',
        art: 'bars',
      },
    ],
  },
  {
    blockType: 'jobTeaser',
    heading: 'Karriere. Gestalte mit uns das Morgen.',
    text: 'Great Place to Work® zertifiziert, flexibel und mitten in Bern. Wir suchen Menschen mit Leidenschaft.',
    link: { label: 'Alle Stellen', href: '/de/karriere/jobs' },
  },
  {
    blockType: 'faq',
    eyebrow: 'FAQ',
    heading: 'Fragen. Kurz beantwortet.',
    items: [
      {
        question: 'Arbeitet DV Bern nur für die öffentliche Hand?',
        answer: 'Nein. Viele unserer Fachlösungen laufen bei Kantonen, Gemeinden und Ausgleichskassen. Unsere IT-Services und unsere Beratung nutzen aber ebenso Unternehmen und Organisationen jeder Grösse.',
      },
      {
        question: 'Wie sicher sind die IT-Services?',
        answer: 'Unsere IT-Services sind nach ISO 27001 zertifiziert. Je nach Anforderungen an Datenschutz und Verfügbarkeit betreiben wir Ihre Lösungen in unserer Private Cloud oder in der Public Cloud.',
      },
      {
        question: 'Wie erreiche ich den Support?',
        answer: 'Telefonisch unter +41 31 378 24 26 oder über unser Support-Portal. Wählen Sie Ihr Produkt aus und los geht’s.',
      },
      {
        question: 'Kann ich mich spontan bewerben?',
        answer: 'Ja. Wenn keine passende Stelle ausgeschrieben ist, freuen wir uns über deine Spontanbewerbung.',
      },
    ],
  },
  {
    blockType: 'cta',
    eyebrow: 'Kontakt',
    heading: 'Ihr Vorhaben. Sprechen wir darüber.',
    text: 'Wir freuen uns auf Ihre Kontaktaufnahme und überzeugen Sie gerne auch persönlich.',
    link: { label: 'Kontakt aufnehmen', href: '/de/kontakt' },
    secondary: { label: '+41 31 378 24 24', href: 'tel:+41313782424' },
  },
]

export const homeFr = [
  {
    eyebrow: 'Digital Consulting · Logiciels · Services IT',
    heading: 'Digital Value. Pour un nouveau demain.',
    lead: 'Nous conseillons, développons et exploitons, depuis près de 50 ans à Berne. Pour les administrations, les assurances sociales et les entreprises qui veulent avancer dans le numérique.',
    primary: { label: 'Nous contacter', href: '/fr/contact' },
    secondary: { label: 'Postes vacants', href: '/fr/carriere/postes-vacants' },
    tags: 'Berne, ISO 27001, 200+ collaborateurs, Cyberadministration, IA',
  },
  { heading: 'Ils font confiance à DV Bern' },
  {
    items: [
      { label: 'ans de Digital Value' },
      { label: 'collaboratrices et collaborateurs' },
      { label: 'services IT certifiés' },
      { label: 'domaines, un seul interlocuteur' },
    ],
  },
  {
    eyebrow: 'Prestations',
    heading: 'Trois domaines. Une exigence.',
    lead: 'De la stratégie au logiciel jusqu’à l’exploitation : tout d’une seule main, indépendant et sur mesure.',
    cards: [
      {
        title: 'Digital Consulting',
        text: 'Stratégie, numérisation, transformation numérique et intelligence artificielle. Nous apportons de la clarté et vous accompagnons sur votre chemin.',
        href: `${SERVICES}/fr/consulting-numerique`,
      },
      {
        title: 'Développement logiciel',
        text: 'Vous avez une idée, nous développons le logiciel qui lui correspond : de l’analyse à la conception et à la visualisation, jusqu’au forfait sans souci.',
        href: `${SERVICES}/fr/developpement-logiciel`,
      },
      {
        title: 'Services IT',
        text: 'Conseil, poste de travail, cloud, support sur site, sécurité et communication. Certifiés ISO 27001, pour que vos processus tournent.',
        href: `${SERVICES}/fr/services-it`,
      },
    ],
  },
  {
    eyebrow: 'Démarche',
    heading: 'Du besoin à l’exploitation. Avec un seul partenaire.',
    lead: 'Nous accompagnons vos projets de la première question jusqu’à l’exploitation sécurisée, avec les mêmes personnes à chaque étape.',
    steps: [
      { title: 'Comprendre', text: 'Nous clarifions avec vous objectifs, processus et cadre.', nodes: 'Objectifs, Processus, Loi' },
      { title: 'Développer', text: 'Nos équipes créent des logiciels qui s’intègrent à votre environnement.', nodes: 'Application, Interfaces, Données' },
      { title: 'Exploiter', text: 'Nous exploitons vos systèmes en toute sécurité, certifiés ISO 27001, en Suisse.', nodes: 'Hébergement, Sécurité, Support' },
      { title: 'Aller plus loin', text: 'Avec l’IA et de nouvelles idées, nous faisons évoluer vos solutions ensemble.', nodes: 'IA, Automatisation, Analyse' },
    ],
  },
  {
    eyebrow: 'Intelligence artificielle',
    heading: 'L’IA avec discernement. Là où elle soulage vraiment.',
    text: 'Nous utilisons l’intelligence artificielle là où elle aide de manière mesurable : par exemple chez WORKCONTROL Suisse, où une nouvelle plateforme catégorise et automatise les demandes des clients. De la stratégie à l’exploitation sécurisée.',
    link: { label: 'Découvrir le conseil en IA', href: `${SERVICES}/fr/consulting-numerique` },
  },
  {
    eyebrow: 'Pour qui nous travaillons',
    heading: 'Secteurs. Là où nos logiciels portent le quotidien.',
    lead: 'Bon nombre de nos solutions métier tournent depuis des années auprès de cantons, de communes et d’assurances sociales.',
    items: [
      {
        title: 'Cantons et communes',
        text: 'Taxation fiscale, registre du commerce et bons de garde : des solutions métier sur lesquelles les administrations s’appuient depuis des années.',
      },
      { title: 'Assurances sociales', text: 'Calcul et versement des prestations AVS et AI du 1er pilier pour les caisses de compensation.' },
      {
        title: 'Formation et accueil',
        text: 'kiBon pour les bons de garde, kiBon Stip pour les bourses, eSAD pour les dossiers médicaux scolaires et kitAdmin pour les crèches.',
      },
      {
        title: 'Construction et marchés publics',
        text: 'DAHochbau pour l’adjudication de travaux et DecisionAdvisor pour les appels d’offres, y compris les mini-tenders.',
      },
      { title: 'Entreprises', text: 'Services IT du poste de travail au cloud, gestion des contrats avec ConTracker et IA dans le service client.' },
    ],
  },
  {
    heading: 'Carrière. Façonne demain avec nous.',
    text: 'Certifiée Great Place to Work®, flexible et au cœur de Berne. Nous cherchons des personnes passionnées.',
    link: { label: 'Tous les postes', href: '/fr/carriere/postes-vacants' },
  },
  {
    eyebrow: 'FAQ',
    heading: 'Questions. Réponses courtes.',
    items: [
      {
        question: 'DV Bern travaille-t-elle uniquement pour le secteur public ?',
        answer: 'Non. Beaucoup de nos solutions métier tournent auprès de cantons, de communes et de caisses de compensation. Mais nos services IT et notre conseil s’adressent tout autant aux entreprises et organisations de toute taille.',
      },
      {
        question: 'Quel est le niveau de sécurité des services IT ?',
        answer: 'Nos services IT sont certifiés ISO 27001. Selon vos exigences en matière de protection des données et de disponibilité, nous exploitons vos solutions dans notre cloud privé ou dans le cloud public.',
      },
      {
        question: 'Comment joindre le support ?',
        answer: 'Par téléphone au +41 31 378 24 26 ou via notre portail de support. Choisissez votre produit et c’est parti.',
      },
      {
        question: 'Puis-je envoyer une candidature spontanée ?',
        answer: 'Oui. Si aucun poste ne correspond, nous nous réjouissons de recevoir ta candidature spontanée.',
      },
    ],
  },
  {
    eyebrow: 'Contact',
    heading: 'Votre projet. Parlons-en.',
    text: 'Nous nous réjouissons de votre prise de contact et vous convainquons volontiers en personne.',
    link: { label: 'Nous contacter', href: '/fr/contact' },
    secondary: { label: '+41 31 378 24 24', href: 'tel:+41313782424' },
  },
]

type Json = unknown

/**
 * Lays the French texts over the saved German layout, so blocks and array rows keep their ids
 * (Payload stores one row per block; only localized fields differ per language).
 */
export const overlay = (base: Json, localized: Json): Json => {
  if (Array.isArray(base)) return base.map((item, i) => overlay(item, Array.isArray(localized) ? localized[i] : undefined))
  if (base && typeof base === 'object') {
    const extra = (localized && typeof localized === 'object' ? localized : {}) as Record<string, Json>
    return Object.fromEntries(Object.entries(base).map(([key, value]) => [key, key in extra ? overlay(value, extra[key]) : value]))
  }
  return localized ?? base
}

/** Hero headings of earlier seeded home pages (v2, v3 before the scroll story); only such an untouched page is replaced. */
const SEEDED_HEADINGS = ['Digital Value für ein neues Morgen.', 'Digital Value. Für ein neues Morgen.']

/**
 * Brings an existing database to the v3 home page once (runs with every deploy, see index.ts).
 * Pages that marketing already changed are left alone.
 */
export const upgradeHomePage = async (payload: Payload) => {
  const { docs } = await payload.find({ collection: 'pages', where: { path: { equals: '' } }, locale: 'de', depth: 0, limit: 1 })
  const home = docs[0]
  const layout = (home?.layout ?? []) as { blockType?: string; heading?: string }[]
  const seeded = SEEDED_HEADINGS.includes(layout[0]?.heading ?? '')
  if (!home || !seeded || layout.some((block) => block.blockType === 'story')) return

  const ctx = { skipTranslate: true }
  const de = await payload.update({ collection: 'pages', id: home.id, locale: 'de', context: ctx, data: { layout: homeDe, _status: 'published' } as never })
  await payload.update({ collection: 'pages', id: home.id, locale: 'fr', context: ctx, data: { layout: overlay(de.layout, homeFr), _status: 'published' } as never })
  payload.logger.info('Home page upgraded to art direction v3.')
}
