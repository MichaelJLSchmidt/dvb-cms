import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import type { Image } from '../content/types';
import { DvHref } from '../shared/link.directive';
import { Reveal } from '../shared/reveal.directive';

interface Card {
  title: string;
  text?: string | null;
  href?: string | null;
  image?: Image | null;
}

@Component({
  selector: 'dv-card-grid',
  imports: [DvHref, NgTemplateOutlet, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', '[attr.id]': 'anchor() || null' },
  template: `
    <div class="wrap">
      @if (heading()) {
        <h2 dvReveal>{{ heading() }}</h2>
      }
      <ul>
        @for (card of cards(); track $index) {
          <li [dvReveal]="$index * 90">
            <ng-template #body>
              @if (card.image) {
                <img [src]="card.image.url" [alt]="card.image.alt" loading="lazy" />
              }
              <span class="gl" aria-hidden="true"></span>
              <h3>{{ card.title }}</h3>
              @if (card.text) {
                <p>{{ card.text }}</p>
              }
            </ng-template>
            @if (card.href) {
              <a class="card" [dvHref]="card.href"><ng-container [ngTemplateOutlet]="body" /></a>
            } @else {
              <div class="card"><ng-container [ngTemplateOutlet]="body" /></div>
            }
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host { display: block; }
    h2 { margin-bottom: 48px; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px; }
    .card { display: block; height: 100%; text-decoration: none; border-radius: var(--radius); padding: 28px; background: var(--card); transition: transform var(--t3) var(--out), box-shadow var(--t3) var(--out), background var(--t3) var(--out); }
    a.card:hover { transform: translateY(-6px); background: #fff; box-shadow: 0 22px 44px -26px rgb(3 30 47 / 0.45); }
    .gl { display: block; height: 6px; border-radius: 3px; background: linear-gradient(90deg, var(--blue), var(--sun)); transform-origin: left; transform: scaleX(0.25); transition: transform var(--t4) var(--out); margin-bottom: 22px; }
    a.card:hover .gl { transform: none; }
    img { border-radius: 14px; margin-bottom: 20px; aspect-ratio: 16 / 10; object-fit: cover; width: 100%; }
    p { color: var(--soft); margin-bottom: 0; }
  `,
})
export class CardGrid {
  readonly heading = input<string | null>();
  readonly cards = input<Card[]>([]);
  readonly anchor = input<string | null>();
}
