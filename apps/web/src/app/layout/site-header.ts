import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ContentService } from '../content/content.service';
import { t } from '../content/i18n';
import type { Locale } from '../content/types';
import { Logo } from '../shared/logo';

/** Floats over the hero; turns solid once the page scrolls. */
@Component({
  selector: 'dv-site-header',
  imports: [RouterLink, RouterLinkActive, Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.over-dark]': "tone() === 'light'",
    '[class.solid]': 'scrolled() || open()',
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'open.set(false)',
  },
  template: `
    <a class="skip btn dark" href="#main">{{ s().skip }}</a>
    <div class="bar">
      <a class="home" [routerLink]="'/' + locale()"><dv-logo [tone]="logoTone()" /></a>
      <button class="burger" type="button" [attr.aria-expanded]="open()" aria-controls="nav" (click)="open.set(!open())">
        <span class="visually-hidden">{{ s().menu }}</span><i></i><i></i>
      </button>
      <nav id="nav" [class.open]="open()" aria-label="Hauptnavigation">
        @for (item of nav(); track item.id) {
          <a class="ln" [routerLink]="content.pageUrl(locale(), item)" routerLinkActive="active" (click)="open.set(false)">{{ item.title }}</a>
        }
        <a class="lang" [routerLink]="alternate()" [attr.hreflang]="other()" [attr.lang]="other()">{{ other().toUpperCase() }}<span class="visually-hidden"> – {{ s().switchTo }}</span></a>
      </nav>
    </div>
  `,
  styles: `
    :host { position: fixed; inset: 0 0 auto; z-index: 50; color: var(--ink); transition: background var(--t3) var(--out), color var(--t3) var(--out), box-shadow var(--t3) var(--out); }
    :host(.over-dark) { color: var(--paper); }
    :host(.solid) { color: var(--ink); background: rgb(250 250 248 / 0.86); backdrop-filter: blur(14px) saturate(1.4); box-shadow: 0 1px 0 var(--line); }
    .bar { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 18px var(--gutter); max-width: 1440px; margin: 0 auto; }
    .home { height: 30px; display: inline-flex; }
    nav { display: flex; align-items: center; gap: 6px 28px; font-size: 15.5px; }
    nav a { text-decoration: none; opacity: 0.86; transition: opacity var(--t2) var(--out); }
    nav a:hover, nav a.active { opacity: 1; }
    nav a.active { background-size: 100% 2px; }
    .lang { font-weight: 600; font-size: 14px; letter-spacing: 0.06em; border: 1.5px solid currentColor; border-radius: 16px; padding: 4px 10px; }
    .skip { position: absolute; left: 16px; top: -80px; z-index: 60; }
    .skip:focus { top: 16px; }
    .burger { display: none; width: 44px; height: 44px; border: 0; background: none; color: inherit; cursor: pointer; position: relative; }
    .burger i { position: absolute; left: 11px; right: 11px; height: 2px; background: currentColor; border-radius: 1px; transition: transform var(--t3) var(--out); }
    .burger i:first-of-type { top: 17px; }
    .burger i:last-of-type { top: 25px; }
    .burger[aria-expanded='true'] i:first-of-type { transform: translateY(4px) rotate(45deg); }
    .burger[aria-expanded='true'] i:last-of-type { transform: translateY(-4px) rotate(-45deg); }
    @media (max-width: 760px) {
      .burger { display: block; }
      nav { position: absolute; inset: 100% 0 auto; flex-direction: column; align-items: flex-start; gap: 20px; padding: 24px var(--gutter) 36px; background: var(--paper); color: var(--ink); font: 600 26px/1.1 var(--display); box-shadow: 0 24px 40px -30px rgb(3 30 47 / 0.5); clip-path: inset(0 0 100% 0); visibility: hidden; transition: clip-path var(--t3) var(--out), visibility 0s var(--t3); }
      nav.open { clip-path: inset(0); visibility: visible; transition: clip-path var(--t3) var(--out); }
      .lang { font: 600 14px var(--text); }
    }
  `,
})
export class SiteHeader {
  protected readonly content = inject(ContentService);
  readonly locale = input.required<Locale>();
  /** `light` = the page starts with a dark hero, so text and logo start white. */
  readonly tone = input<'dark' | 'light'>('dark');
  /** URL of this page in the other language. */
  readonly alternate = input.required<string>();

  protected readonly scrolled = signal(false);
  protected readonly open = signal(false);
  protected readonly s = computed(() => t(this.locale()));
  protected readonly other = computed<Locale>(() => (this.locale() === 'de' ? 'fr' : 'de'));
  protected readonly nav = computed(() => this.content.nav(this.locale()));
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }
  protected readonly logoTone = computed(() => (this.tone() === 'light' && !this.scrolled() && !this.open() ? 'light' : 'dark'));
}
