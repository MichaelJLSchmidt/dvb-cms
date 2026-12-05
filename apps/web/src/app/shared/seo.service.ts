import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import data from '../../content/content.json';
import type { Locale } from '../content/types';

/** Public base URL, written into content.json by the build (Vercel domain or GitHub Pages). */
export const SITE_URL: string = (data as { siteUrl?: string }).siteUrl ?? 'https://michaeljlschmidt.github.io/dvb-cms';

export interface SeoData {
  locale: Locale;
  title: string;
  description?: string | null;
  path: string;
  alternates: Partial<Record<Locale, string>>;
  image?: string | null;
  jsonLd?: object;
}

/** Title, description, canonical, hreflang, Open Graph and JSON-LD for each prerendered page. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly doc = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  set(data: SeoData): void {
    const fullTitle = data.title.includes('DV Bern') ? data.title : `${data.title} – DV Bern`;
    this.title.setTitle(fullTitle);
    this.doc.documentElement.lang = data.locale;
    const tags: Record<string, string | null | undefined> = {
      description: data.description,
      'og:title': fullTitle,
      'og:description': data.description,
      'og:url': SITE_URL + data.path,
      'og:image': data.image,
      'og:type': 'website',
      'og:locale': data.locale === 'de' ? 'de_CH' : 'fr_CH',
      'twitter:card': data.image ? 'summary_large_image' : 'summary',
    };
    for (const [name, content] of Object.entries(tags)) {
      const attr = name.startsWith('og:') ? 'property' : 'name';
      if (content) this.meta.updateTag({ [attr]: name, content });
      else this.meta.removeTag(`${attr}="${name}"`);
    }

    this.doc.head.querySelectorAll('link[data-seo], script[data-seo]').forEach((n) => n.remove());
    this.link('canonical', SITE_URL + data.path);
    for (const [locale, path] of Object.entries(data.alternates)) this.link('alternate', SITE_URL + path, locale);
    if (data.jsonLd) {
      const script = this.doc.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo', '');
      script.textContent = JSON.stringify(data.jsonLd);
      this.doc.head.appendChild(script);
    }
  }

  private link(rel: string, href: string, hreflang?: string): void {
    const link = this.doc.createElement('link');
    link.rel = rel;
    link.href = href;
    link.setAttribute('data-seo', '');
    if (hreflang) link.hreflang = hreflang;
    this.doc.head.appendChild(link);
  }
}
