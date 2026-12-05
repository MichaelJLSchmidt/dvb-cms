import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../content/content.service';
import type { Locale } from '../content/types';
import { Logo } from '../shared/logo';

@Component({
  selector: 'dv-site-footer',
  imports: [RouterLink, Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <div class="top">
        <dv-logo tone="light" />
        @if (site().claim) {
          <p class="claim">{{ site().claim }}</p>
        }
      </div>
      <div class="cols">
        <address>{{ site().contact.address }}</address>
        <p>
          @if (site().contact.phone) {
            <a class="ln" [href]="'tel:' + site().contact.phone!.replaceAll(' ', '')">{{ site().contact.phone }}</a><br />
          }
          @if (site().contact.email) {
            <a class="ln" [href]="'mailto:' + site().contact.email">{{ site().contact.email }}</a>
          }
        </p>
        <nav aria-label="Footer">
          @for (item of nav(); track item.id) {
            <a class="ln" [routerLink]="content.pageUrl(locale(), item)">{{ item.title }}</a>
          }
          @for (s of site().social; track s.href) {
            <a class="ln" [href]="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
          }
        </nav>
      </div>
      <p class="note">Testumgebung mit Payload CMS · Inhalte von dvbern.ch, Team = Beispieldaten</p>
    </div>
  `,
  styles: `
    :host { display: block; background: var(--night); color: #c9d6de; padding: clamp(56px, 8vw, 96px) var(--gutter) 40px; font-size: 15.5px; }
    .top { display: flex; justify-content: space-between; align-items: end; gap: 24px; flex-wrap: wrap; padding-bottom: 40px; border-bottom: 1px solid rgb(255 255 255 / 0.12); }
    dv-logo { height: 34px; }
    .claim { font: 600 clamp(20px, 2.4vw, 28px)/1.15 var(--display); color: var(--paper); margin: 0; max-width: 24ch; letter-spacing: -0.02em; }
    .cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; padding: 40px 0; }
    address { font-style: normal; white-space: pre-line; }
    p { margin: 0; }
    nav { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
    a { text-decoration: none; color: var(--paper); }
    .note { font-size: 13px; opacity: 0.6; }
  `,
})
export class SiteFooter {
  protected readonly content = inject(ContentService);
  readonly locale = input.required<Locale>();
  protected readonly site = computed(() => this.content.locale(this.locale()).site);
  protected readonly nav = computed(() => this.content.nav(this.locale()));
}
