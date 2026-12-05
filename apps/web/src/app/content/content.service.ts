import { Injectable } from '@angular/core';
import data from '../../content/content.json';
import { JOB_BASE } from './i18n';
import type { Content, Job, Locale, LocaleContent, Page } from './types';

const content = data as unknown as Content;
export const LOCALES: Locale[] = ['de', 'fr'];

/** Read-only access to the content pulled from Payload at build time. */
@Injectable({ providedIn: 'root' })
export class ContentService {
  locale(locale: Locale): LocaleContent {
    return content.locales[locale];
  }

  page(locale: Locale, path: string): Page | undefined {
    return this.locale(locale).pages.find((p) => p.path === path);
  }

  job(locale: Locale, slug: string): Job | undefined {
    return this.locale(locale).jobs.find((j) => j.slug === slug);
  }

  nav(locale: Locale): Page[] {
    return this.locale(locale)
      .pages.filter((p) => p.showInNav)
      .sort((a, b) => a.navOrder - b.navOrder);
  }

  pageUrl(locale: Locale, page: Pick<Page, 'path'>): string {
    return `/${locale}${page.path ? '/' + page.path : ''}`;
  }

  jobUrl(locale: Locale, job: Pick<Job, 'slug'>): string {
    return `/${locale}/${JOB_BASE[locale]}/${job.slug}`;
  }

  /** The same page or job in the other language, falling back to its home page. */
  translationUrl(locale: Locale, target: Locale, ref: { page?: Page; job?: Job }): string {
    if (ref.page) {
      const other = this.locale(target).pages.find((p) => p.id === ref.page!.id);
      if (other) return this.pageUrl(target, other);
    }
    if (ref.job) {
      const other = this.locale(target).jobs.find((j) => j.id === ref.job!.id);
      if (other) return this.jobUrl(target, other);
    }
    return `/${target}`;
  }

  /** All prerendered paths below a locale (for the catch-all route), without the locale itself. */
  pagePaths(locale: Locale): string[] {
    return this.locale(locale).pages.map((p) => p.path).filter(Boolean);
  }

  jobSlugs(locale: Locale): string[] {
    return this.locale(locale).jobs.map((j) => j.slug);
  }
}
