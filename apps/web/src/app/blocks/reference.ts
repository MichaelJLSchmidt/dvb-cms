import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Image } from '../content/types';
import { Reveal } from '../shared/reveal.directive';

@Component({
  selector: 'dv-reference',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', '[attr.id]': 'anchor() || null' },
  template: `
    <div class="wrap">
      <div class="head" dvReveal>
        @if (logo(); as l) {
          <img [src]="l.url" [alt]="l.alt || customer()" loading="lazy" />
        } @else {
          <p class="eyebrow">{{ customer() }}</p>
        }
      </div>
      @if (quote()) {
        <blockquote dvReveal="100">
          <p>«{{ quote() }}»</p>
          @if (author()) {
            <footer>{{ author() }}</footer>
          }
        </blockquote>
      }
      @if (bodyHtml()) {
        <div class="prose" dvReveal="200" [innerHTML]="bodyHtml()"></div>
      }
    </div>
  `,
  styles: `
    :host { display: block; }
    .head img { height: 48px; width: auto; }
    blockquote { margin: 32px 0; }
    blockquote p { font: 600 clamp(26px, 3.4vw, 44px)/1.15 var(--display); letter-spacing: -0.025em; max-width: 28ch; margin: 0; }
    blockquote footer { margin-top: 18px; color: var(--soft); }
  `,
})
export class Reference {
  readonly customer = input.required<string>();
  readonly logo = input<Image | null>();
  readonly quote = input<string | null>();
  readonly author = input<string | null>();
  readonly bodyHtml = input<string | null>();
  readonly anchor = input<string | null>();
}
