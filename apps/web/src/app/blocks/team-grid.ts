import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { ContentService } from '../content/content.service';
import { t } from '../content/i18n';
import type { Locale } from '../content/types';
import { FilterChips } from '../shared/filter-chips';

/** Everyone, filterable by branch. People without a photo get a dawn placeholder with their initials. */
@Component({
  selector: 'dv-team-grid',
  imports: [FilterChips],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', '[attr.id]': 'anchor() || null' },
  template: `
    <div class="wrap">
      <div class="head">
        @if (heading()) {
          <h2>{{ heading() }}</h2>
        }
        @if (showFilter()) {
          <dv-filter-chips [label]="s().filterTeam" [allLabel]="s().all" [options]="branches()" [(value)]="branch" />
        }
        <p class="count" aria-live="polite">{{ s().people(visible().length) }}</p>
      </div>
      <ul>
        @for (m of visible(); track m.id) {
          <li [style.--i]="$index">
            <div class="ph" [class.init]="!m.photo">
              @if (m.photo) {
                <img [src]="m.photo.url" [alt]="m.photo.alt || m.name" loading="lazy" />
              } @else {
                <span aria-hidden="true">{{ initials(m.name) }}</span>
              }
            </div>
            <b>{{ m.name }}</b>
            <span class="fn">{{ m.function }}</span>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host { display: block; }
    .head { display: flex; flex-direction: column; gap: 24px; margin-bottom: 40px; }
    .count { margin: 0; color: var(--soft); font-size: 15px; }
    ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 32px 20px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 180px), 1fr)); }
    li { animation: fade var(--t3) var(--out) both; animation-delay: calc(min(var(--i), 12) * 40ms); }
    .ph { aspect-ratio: 4 / 5; border-radius: var(--radius); overflow: hidden; position: relative; display: grid; place-items: center; background: var(--haze); }
    .ph img { width: 100%; height: 100%; object-fit: cover; transition: transform var(--t4) var(--out); }
    li:hover .ph img { transform: scale(1.04); }
    .ph.init { background: var(--dawn); }
    .ph.init::after { content: ''; position: absolute; inset: 0; background: var(--grain); opacity: 0.15; }
    .ph span { position: relative; z-index: 1; font: 600 40px var(--display); color: var(--paper); letter-spacing: -0.03em; }
    b { display: block; margin-top: 14px; font-weight: 600; }
    .fn { font-size: 15px; color: var(--soft); }
  `,
})
export class TeamGrid {
  private readonly content = inject(ContentService);
  readonly locale = input.required<Locale>();
  readonly heading = input<string | null>();
  readonly showFilter = input(true);
  readonly anchor = input<string | null>();

  protected readonly s = computed(() => t(this.locale()));
  protected readonly branch = signal<string | null>(null);
  protected readonly branches = computed(() => this.content.locale(this.locale()).branches);
  protected readonly visible = computed(() =>
    this.content.locale(this.locale()).team.filter((m) => !this.branch() || m.branch === this.branch()),
  );
  protected initials(name: string): string {
    return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('');
  }
}
