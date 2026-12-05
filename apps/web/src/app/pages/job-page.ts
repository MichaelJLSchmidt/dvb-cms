import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, LOCALES } from '../content/content.service';
import { JOB_BASE, t } from '../content/i18n';
import type { Locale } from '../content/types';
import { SiteFooter } from '../layout/site-footer';
import { SiteHeader } from '../layout/site-header';
import { workload } from '../shared/format';
import { Reveal } from '../shared/reveal.directive';
import { SITE_URL, SeoService } from '../shared/seo.service';
import { NotFound } from './not-found';

/**
 * Job detail: the landing page for links from job portals. Everything above the fold answers
 * "what, how much, where"; «Jetzt bewerben» goes to the Abacus form.
 */
@Component({
  selector: 'dv-job-page',
  imports: [RouterLink, SiteHeader, SiteFooter, NotFound, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dv-site-header [locale]="locale()" tone="light" [alternate]="alternate()" />
    <main id="main">
      @if (job(); as j) {
        <header class="top grain">
          <div class="pulse" aria-hidden="true"><b></b><i></i><i></i><i></i></div>
          <div class="in">
            <a class="back ln" [routerLink]="'/' + locale() + '/' + base()">← {{ s().allJobs }}</a>
            <h1>{{ j.title }}</h1>
            <dl class="facts">
              @if (wl()) {
                <div><dt>{{ s().workload }}</dt><dd>{{ wl() }}</dd></div>
              }
              <div><dt>{{ s().location }}</dt><dd>{{ j.location }}</dd></div>
              <div><dt>{{ s().start }}</dt><dd>{{ j.start || s().byArrangement }}</dd></div>
              @if (j.branch) {
                <div><dt>{{ s().branch }}</dt><dd>{{ j.branch.title }}</dd></div>
              }
            </dl>
            <a class="btn" [href]="j.applyUrl" target="_blank" rel="noopener">{{ s().apply }} <span class="ar" aria-hidden="true">→</span></a>
          </div>
        </header>

        <div class="body band">
          <article class="wrap">
            @if (j.introHtml) {
              <div class="prose intro" dvReveal [innerHTML]="j.introHtml"></div>
            }
            @for (sec of sections(); track sec.id) {
              <section [id]="sec.id" dvReveal>
                <h2>{{ sec.title }}</h2>
                <div class="prose" [innerHTML]="sec.html"></div>
              </section>
            }
            @if (benefits().length) {
              <section id="benefits" dvReveal>
                <h2>{{ s().benefits }}</h2>
                <ul class="benefits">
                  @for (b of benefits(); track $index) {
                    <li>{{ b }}</li>
                  }
                </ul>
              </section>
            }
          </article>
          <aside>
            <div class="card">
              <p class="note">{{ s().applyNote }}</p>
              <a class="btn dark" [href]="j.applyUrl" target="_blank" rel="noopener">{{ s().apply }} <span class="ar" aria-hidden="true">→</span></a>
              @if (j.contact) {
                <div class="contact">
                  <p class="eyebrow">{{ s().contact }}</p>
                  <b>{{ j.contact.name }}</b>
                  <span>{{ j.contact.function }}</span>
                  @if (j.contact.email) {
                    <a class="ln" [href]="'mailto:' + j.contact.email">{{ j.contact.email }}</a>
                  }
                </div>
              }
            </div>
          </aside>
        </div>
        <a class="mobile-apply btn dark" [href]="j.applyUrl" target="_blank" rel="noopener">{{ s().apply }} <span class="ar" aria-hidden="true">→</span></a>
      } @else {
        <dv-not-found [locale]="locale()" />
      }
    </main>
    <dv-site-footer [locale]="locale()" />
  `,
  styles: `
    .top { background: var(--dawn); color: var(--paper); padding: 140px var(--gutter) clamp(48px, 7vw, 88px); overflow: hidden; }
    .top .pulse { right: 10%; bottom: 0; }
    .in { position: relative; z-index: 3; max-width: 1200px; margin: 0 auto; }
    .back { text-decoration: none; font-size: 15px; opacity: 0.85; animation: fade var(--t4) var(--out) both; }
    h1 { font-size: clamp(36px, 5.6vw, 76px); letter-spacing: -0.035em; max-width: 20ch; margin: 24px 0 36px; animation: fade var(--t4) var(--out) 80ms both; }
    .facts { display: flex; flex-wrap: wrap; gap: 16px 48px; margin: 0 0 36px; animation: fade var(--t4) var(--out) 200ms both; }
    .facts dt { font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.7; }
    .facts dd { margin: 4px 0 0; font: 600 20px var(--display); }
    .top .btn { animation: fade var(--t4) var(--out) 320ms both; }
    .body { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: clamp(32px, 6vw, 96px); max-width: calc(1200px + 2 * var(--gutter)); margin: 0 auto; align-items: start; }
    .wrap { margin: 0; }
    .intro { font-size: clamp(18px, 1.5vw, 20px); }
    section { margin-top: clamp(48px, 6vw, 80px); }
    section h2 { font-size: clamp(28px, 3.2vw, 40px); margin-bottom: 20px; }
    .benefits { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
    .benefits li { background: var(--card); border-radius: 16px; padding: 18px 20px; font-weight: 500; }
    aside { position: sticky; top: 104px; }
    .card { background: var(--card); border-radius: var(--radius); padding: 28px; display: flex; flex-direction: column; gap: 18px; align-items: flex-start; }
    .note { margin: 0; color: var(--soft); font-size: 15px; }
    .contact { border-top: 1px solid var(--line); padding-top: 18px; display: flex; flex-direction: column; gap: 2px; width: 100%; }
    .contact .eyebrow { margin: 0 0 8px; font-size: 12px; }
    .contact span { color: var(--soft); font-size: 15px; }
    .contact a { margin-top: 8px; text-decoration: none; font-size: 15px; }
    .mobile-apply { display: none; }
    @media (max-width: 900px) {
      .body { grid-template-columns: 1fr; }
      aside { position: static; }
      .body { padding-bottom: 120px; }
      .mobile-apply { display: inline-flex; position: fixed; right: 16px; bottom: 16px; z-index: 40; box-shadow: 0 16px 32px -16px rgb(3 30 47 / 0.6); }
    }
  `,
})
export class JobPage {
  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);
  /** Route params (component input binding). */
  readonly slug = input.required<string>();
  readonly lang = input<Locale>('de');

  protected readonly locale = computed<Locale>(() => (LOCALES.includes(this.lang()) ? this.lang() : 'de'));
  protected readonly s = computed(() => t(this.locale()));
  protected readonly base = computed(() => JOB_BASE[this.locale()]);
  protected readonly job = computed(() => this.content.job(this.locale(), this.slug()));
  protected readonly wl = computed(() => (this.job() ? workload(this.job()!) : null));
  protected readonly benefits = computed(() => this.content.locale(this.locale()).site.benefits);
  protected readonly sections = computed(() => {
    const j = this.job();
    if (!j) return [];
    const s = this.s();
    return [
      { id: 'aufgaben', title: s.tasks, html: j.tasksHtml },
      { id: 'profil', title: s.profile, html: j.profileHtml },
      { id: 'angebot', title: s.offer, html: j.offerHtml },
    ].filter((sec) => sec.html);
  });
  protected readonly alternate = computed(() =>
    this.content.translationUrl(this.locale(), this.locale() === 'de' ? 'fr' : 'de', { job: this.job() }),
  );

  constructor() {
    effect(() => {
      const job = this.job();
      const locale = this.locale();
      if (!job) return;
      const path = this.content.jobUrl(locale, job);
      const description = job.teaser || job.introHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
      this.seo.set({
        locale,
        title: job.title,
        description,
        path,
        image: job.shareImage?.wide,
        alternates: Object.fromEntries(
          LOCALES.map((l) => [l, l === locale ? path : this.content.translationUrl(locale, l, { job })]),
        ),
        // Google for Jobs
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'JobPosting',
          title: job.title,
          description: [job.introHtml, job.tasksHtml, job.profileHtml, job.offerHtml].join(''),
          datePosted: job.publishedAt.slice(0, 10),
          ...(job.expiresAt ? { validThrough: job.expiresAt } : {}),
          employmentType: job.employmentType === 'praktikum' ? 'INTERN' : job.workloadMax && job.workloadMax < 100 ? 'PART_TIME' : 'FULL_TIME',
          hiringOrganization: { '@type': 'Organization', name: 'DV Bern AG', sameAs: 'https://www.dvbern.ch', logo: `${SITE_URL}/favicon.svg` },
          jobLocation: {
            '@type': 'Place',
            address: { '@type': 'PostalAddress', streetAddress: 'Nussbaumstrasse 21', postalCode: '3006', addressLocality: job.location, addressCountry: 'CH' },
          },
          directApply: false,
          url: SITE_URL + path,
        },
      });
    });
  }
}
