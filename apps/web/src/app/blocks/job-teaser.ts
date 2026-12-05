import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ContentService } from '../content/content.service';
import type { Link, Locale } from '../content/types';
import { DvHref } from '../shared/link.directive';
import { Reveal } from '../shared/reveal.directive';

@Component({
  selector: 'dv-job-teaser',
  imports: [DvHref, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band tight', '[attr.id]': 'anchor() || null' },
  template: `
    <a class="wrap panel" [dvHref]="link()?.href" dvReveal>
      <span class="count" aria-hidden="true">{{ count() }}</span>
      <span class="txt">
        @if (heading()) {
          <h2>{{ heading() }}</h2>
        }
        @if (text()) {
          <p>{{ text() }}</p>
        }
        @if (link()?.label) {
          <span class="btn dark">{{ link()!.label }} ({{ count() }}) <span class="ar" aria-hidden="true">→</span></span>
        }
      </span>
    </a>
  `,
  styles: `
    :host { display: block; }
    .panel { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: clamp(24px, 5vw, 80px); align-items: center; text-decoration: none; background: var(--card); border-radius: 32px; padding: clamp(32px, 6vw, 72px); transition: background var(--t3) var(--out); }
    .panel:hover { background: var(--haze); }
    .count { font: 700 clamp(96px, 16vw, 200px)/0.85 var(--display); letter-spacing: -0.06em; background: var(--dawn); -webkit-background-clip: text; background-clip: text; color: transparent; }
    p { color: var(--soft); margin: 14px 0 26px; }
    @media (max-width: 600px) { .panel { grid-template-columns: 1fr; } }
  `,
})
export class JobTeaser {
  private readonly content = inject(ContentService);
  readonly locale = input.required<Locale>();
  readonly heading = input<string | null>();
  readonly text = input<string | null>();
  readonly link = input<Link | null>();
  readonly anchor = input<string | null>();
  protected readonly count = computed(() => this.content.locale(this.locale()).jobs.length);
}
