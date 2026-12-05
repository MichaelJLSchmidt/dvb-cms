import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { BlockOutlet } from '../blocks/block-outlet';
import { ContentService, LOCALES } from '../content/content.service';
import type { Locale } from '../content/types';
import { SiteFooter } from '../layout/site-footer';
import { SiteHeader } from '../layout/site-header';
import { SeoService } from '../shared/seo.service';
import { NotFound } from './not-found';

/** Any page built in the CMS, addressed by its path: /de/ueber-uns/team → locale de, path ueber-uns/team. */
@Component({
  selector: 'dv-cms-page',
  imports: [BlockOutlet, SiteHeader, SiteFooter, NotFound],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dv-site-header [locale]="locale()" [tone]="tone()" [alternate]="alternate()" />
    <main id="main">
      @if (page(); as p) {
        <dv-blocks [blocks]="p.layout" [locale]="locale()" />
      } @else {
        <dv-not-found [locale]="locale()" />
      }
    </main>
    <dv-site-footer [locale]="locale()" />
  `,
})
export class CmsPage {
  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  private readonly segments = computed(() => this.url().split(/[?#]/)[0].split('/').filter(Boolean));
  protected readonly locale = computed<Locale>(() => (LOCALES.includes(this.segments()[0] as Locale) ? (this.segments()[0] as Locale) : 'de'));
  protected readonly page = computed(() => this.content.page(this.locale(), this.segments().slice(1).join('/')));
  protected readonly tone = computed(() => {
    const first = this.page()?.layout[0] as { blockType?: string; variant?: string } | undefined;
    return first?.blockType === 'hero' && first.variant !== 'paper' ? 'light' : 'dark';
  });
  protected readonly alternate = computed(() => {
    const page = this.page();
    return this.content.translationUrl(this.locale(), this.locale() === 'de' ? 'fr' : 'de', { page });
  });

  constructor() {
    effect(() => {
      const page = this.page();
      const locale = this.locale();
      if (!page) return;
      const alternates = Object.fromEntries(
        LOCALES.map((l) => [l, l === locale ? this.content.pageUrl(l, page) : this.content.translationUrl(locale, l, { page })]),
      );
      this.seo.set({
        locale,
        title: page.meta.title || page.title,
        description: page.meta.description,
        path: this.content.pageUrl(locale, page),
        alternates,
        image: page.meta.image?.wide,
      });
    });
  }
}
