export type Locale = 'de' | 'fr';

export interface Image {
  url: string;
  wide: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Link {
  label?: string | null;
  href?: string | null;
}

export interface Branch {
  id: number;
  key: string;
  title: string;
}

export interface Block {
  id: string;
  blockType: string;
  anchor?: string | null;
  [field: string]: unknown;
}

export interface Page {
  id: number;
  title: string;
  path: string;
  showInNav: boolean;
  navOrder: number;
  meta: { title: string | null; description: string | null; image: Image | null };
  layout: Block[];
}

export interface Job {
  id: number;
  title: string;
  slug: string;
  teaser: string | null;
  branch: Branch | null;
  employmentType: 'festanstellung' | 'lehrstelle' | 'praktikum';
  workloadMin: number | null;
  workloadMax: number | null;
  location: string;
  start: string | null;
  applyUrl: string;
  expiresAt: string | null;
  publishedAt: string;
  introHtml: string;
  tasksHtml: string;
  profileHtml: string;
  offerHtml: string;
  contact: { name: string; function: string; email: string | null } | null;
  shareImage: Image | null;
}

export interface TeamMember {
  id: number;
  name: string;
  function: string;
  branch: string | null;
  photo: Image | null;
}

export interface Site {
  claim: string | null;
  contact: { address?: string; phone?: string; email?: string; supportPhone?: string; supportUrl?: string };
  benefits: string[];
  social: { label: string; href: string }[];
}

export interface LocaleContent {
  site: Site;
  branches: Branch[];
  pages: Page[];
  jobs: Job[];
  team: TeamMember[];
}

export interface Content {
  generatedAt: string;
  siteUrl?: string;
  source: string;
  locales: Record<Locale, LocaleContent>;
}
