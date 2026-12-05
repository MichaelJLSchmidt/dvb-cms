import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Reveal } from '../shared/reveal.directive';

/** Native <details>, so it works without JavaScript; the content eases open where supported. */
@Component({
  selector: 'dv-faq',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', '[attr.id]': 'anchor() || null' },
  template: `
    <div class="wrap">
      @if (heading()) {
        <h2 dvReveal>{{ heading() }}</h2>
      }
      <div class="list">
        @for (item of items(); track $index) {
          <details [dvReveal]="$index * 60">
            <summary>{{ item.question }}<i aria-hidden="true"></i></summary>
            <p>{{ item.answer }}</p>
          </details>
        }
      </div>
    </div>
  `,
  styles: `
    :host { display: block; interpolate-size: allow-keywords; }
    h2 { margin-bottom: 40px; }
    .list { border-top: 1px solid var(--line); max-width: 860px; }
    details { border-bottom: 1px solid var(--line); }
    details::details-content { block-size: 0; overflow: hidden; transition: block-size var(--t3) var(--out), content-visibility var(--t3) allow-discrete; }
    details[open]::details-content { block-size: auto; }
    summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; gap: 24px; padding: 24px 0; font: 600 20px/1.3 var(--display); }
    summary::-webkit-details-marker { display: none; }
    summary i { flex: none; width: 22px; height: 22px; position: relative; margin-top: 2px; }
    summary i::before, summary i::after { content: ''; position: absolute; left: 3px; right: 3px; top: 10px; height: 2px; background: currentColor; transition: transform var(--t3) var(--out); }
    summary i::after { transform: rotate(90deg); }
    details[open] summary i::after { transform: rotate(0); }
    p { margin: 0 0 24px; color: var(--soft); }
  `,
})
export class Faq {
  readonly heading = input<string | null>();
  readonly items = input<{ question: string; answer: string }[]>([]);
  readonly anchor = input<string | null>();
}
