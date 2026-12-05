import type { Locale } from './types';

/** URL segment under which job detail pages live, per language. */
export const JOB_BASE: Record<Locale, string> = { de: 'karriere/jobs', fr: 'carriere/postes-vacants' };

const strings = {
  de: {
    skip: 'Zum Inhalt springen',
    menu: 'Menü',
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
    filterTeam: 'Team nach Bereich filtern',
    people: (n: number) => `${n} ${n === 1 ? 'Person' : 'Personen'}`,
    notFound: 'Diese Seite gibt es nicht (mehr).',
    home: 'Zur Startseite',
    employment: { festanstellung: 'Festanstellung', lehrstelle: 'Lehrstelle', praktikum: 'Praktikum' },
    switchTo: 'Français',
  },
  fr: {
    skip: 'Aller au contenu',
    menu: 'Menu',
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
    filterTeam: 'Filtrer l’équipe par domaine',
    people: (n: number) => `${n} ${n === 1 ? 'personne' : 'personnes'}`,
    notFound: 'Cette page n’existe pas (ou plus).',
    home: 'Vers l’accueil',
    employment: { festanstellung: 'Poste fixe', lehrstelle: 'Apprentissage', praktikum: 'Stage' },
    switchTo: 'Deutsch',
  },
};

export type Strings = (typeof strings)['de'];
export const t = (locale: Locale): Strings => strings[locale];
