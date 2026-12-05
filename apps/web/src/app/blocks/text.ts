import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Reveal } from '../shared/reveal.directive';

@Component({
  selector: 'dv-text',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', '[attr.id]': 'anchor() || null' },
  template: `
    <div class="wrap" [class.split]="heading()">
      @if (heading()) {
        <h2 dvReveal>{{ heading() }}</h2>
      }
      <div class="prose" dvReveal="120" [innerHTML]="bodyHtml()"></div>
    </div>
  `,
  styles: `
    :host { display: block; }
    .split { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(32px, 6vw, 96px); align-items: start; }
    @media (max-width: 820px) { .split { grid-template-columns: 1fr; } }
  `,
})
export class Text {
  readonly heading = input<string | null>();
  readonly bodyHtml = input<string | null>('');
  readonly anchor = input<string | null>();
}
