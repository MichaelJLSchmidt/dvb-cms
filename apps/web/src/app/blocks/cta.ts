import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Link } from '../content/types';
import { DvHref } from '../shared/link.directive';
import { Reveal } from '../shared/reveal.directive';

@Component({
  selector: 'dv-cta',
  imports: [DvHref, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band tight', '[attr.id]': 'anchor() || null' },
  template: `
    <div class="panel grain wrap" dvReveal>
      <div class="pulse" aria-hidden="true"><b></b><i></i><i></i><i></i></div>
      <div class="in">
        <h2>{{ heading() }}</h2>
        @if (text()) {
          <p>{{ text() }}</p>
        }
        @if (link()?.label) {
          <a class="btn" [dvHref]="link()!.href">{{ link()!.label }} <span class="ar" aria-hidden="true">→</span></a>
        }
      </div>
    </div>
  `,
  styles: `
    :host { display: block; }
    .panel { background: var(--dawn); color: var(--paper); border-radius: 32px; overflow: hidden; padding: clamp(40px, 7vw, 88px); }
    .pulse { right: 12%; bottom: 0; }
    .in { position: relative; z-index: 3; }
    h2 { max-width: 18ch; }
    p { opacity: 0.86; font-size: 19px; margin: 18px 0 30px; }
  `,
})
export class Cta {
  readonly heading = input.required<string>();
  readonly text = input<string | null>();
  readonly link = input<Link | null>();
  readonly anchor = input<string | null>();
}
