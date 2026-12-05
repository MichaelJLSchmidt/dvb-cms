import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { t } from '../content/i18n';
import type { Locale } from '../content/types';

@Component({
  selector: 'dv-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band grain' },
  template: `
    <div class="pulse" aria-hidden="true"><b></b><i></i><i></i><i></i></div>
    <div class="wrap in">
      <p class="code">404</p>
      <h1>{{ s().notFound }}</h1>
      <a class="btn" [routerLink]="'/' + locale()">{{ s().home }} <span class="ar" aria-hidden="true">→</span></a>
    </div>
  `,
  styles: `
    :host { display: grid; align-items: end; min-height: 80svh; background: var(--dawn); color: var(--paper); overflow: hidden; }
    .in { position: relative; z-index: 3; width: 100%; }
    .code { font: 700 clamp(80px, 14vw, 180px)/1 var(--display); letter-spacing: -0.05em; margin: 0; opacity: 0.35; }
    h1 { font-size: clamp(32px, 5vw, 64px); margin: 12px 0 32px; max-width: 18ch; }
  `,
})
export class NotFound {
  readonly locale = input<Locale>('de');
  protected readonly s = computed(() => t(this.locale()));
}
