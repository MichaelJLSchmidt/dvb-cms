// @ts-check
/** @typedef {import('./types.js').Locale} Locale */

/** @type {Locale[]} */
export const LOCALES = ['de', 'fr']

/** URL segment under which job pages live, per language. @type {Record<Locale, string>} */
export const JOB_BASE = { de: 'karriere/jobs', fr: 'carriere/postes-vacants' }

const de = {
  skip: 'Zum Inhalt springen',
  menu: 'Menü',
  mainNav: 'Hauptnavigation',
  contactCta: 'Kontakt',
  more: 'Mehr erfahren',
  apply: 'Jetzt bewerben',
  allJobs: 'Alle Stellen',
  workload: 'Pensum',
  location: 'Arbeitsort',
  start: 'Eintritt',
  branch: 'Bereich',
  byArrangement: 'nach Vereinbarung',
  tasks: 'Deine Aufgaben',
  profile: 'Dein Profil',
  offer: 'Wir bieten',
  benefits: 'Was dich bei uns erwartet',
  contact: 'Fragen zur Stelle?',
  applyNote: 'Die Bewerbung läuft über unser Bewerbungsportal.',
  noJobs: 'Zurzeit sind keine Stellen in diesem Bereich offen.',
  all: 'Alle',
  filterJobs: 'Stellen nach Bereich filtern',
  filterTeam: 'Team nach Bereich filtern',
  /** @param {number} n */
  people: (n) => `${n} ${n === 1 ? 'Person' : 'Personen'}`,
  notFound: 'Diese Seite gibt es nicht (mehr).',
  home: 'Zur Startseite',
  address: 'Adresse',
  phone: 'Telefon',
  email: 'E-Mail',
  hours: 'Erreichbar',
  chooseTeam: 'Ansprechstelle wählen',
  support: 'Support',
  footerNav: 'Footer',
  localTime: 'Ortszeit Bern',
  testNote: 'Testumgebung mit Payload CMS · Inhalte von dvbern.ch, Team = Beispieldaten',
  switchTo: 'Français',
}

/** @type {typeof de} */
const fr = {
  skip: 'Aller au contenu',
  menu: 'Menu',
  mainNav: 'Navigation principale',
  contactCta: 'Contact',
  more: 'En savoir plus',
  apply: 'Postuler',
  allJobs: 'Tous les postes',
  workload: 'Taux d’occupation',
  location: 'Lieu',
  start: 'Entrée en fonction',
  branch: 'Domaine',
  byArrangement: 'à convenir',
  tasks: 'Tes missions',
  profile: 'Ton profil',
  offer: 'Ce que nous offrons',
  benefits: 'Ce qui t’attend chez nous',
  contact: 'Des questions sur le poste ?',
  applyNote: 'La candidature se fait via notre portail de recrutement.',
  noJobs: 'Aucun poste n’est actuellement ouvert dans ce domaine.',
  all: 'Tous',
  filterJobs: 'Filtrer les postes par domaine',
  filterTeam: 'Filtrer l’équipe par domaine',
  people: (n) => `${n} ${n === 1 ? 'personne' : 'personnes'}`,
  notFound: 'Cette page n’existe pas (ou plus).',
  home: 'Vers l’accueil',
  address: 'Adresse',
  phone: 'Téléphone',
  email: 'E-mail',
  hours: 'Horaires',
  chooseTeam: 'Choisir un interlocuteur',
  support: 'Support',
  footerNav: 'Pied de page',
  localTime: 'Heure locale à Berne',
  testNote: 'Environnement de test avec Payload CMS · contenus de dvbern.ch, équipe = données fictives',
  switchTo: 'Deutsch',
}

/** @typedef {typeof de} Strings */

/** @param {string | null | undefined} locale @returns {Strings} */
export const t = (locale) => (locale === 'fr' ? fr : de)
