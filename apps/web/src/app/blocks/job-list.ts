import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../content/content.service';
import { t } from '../content/i18n';
import type { Locale } from '../content/types';
import { FilterChips } from '../shared/filter-chips';
import { workload } from '../shared/format';
import { Reveal } from '../shared/reveal.directive';

@Component({
  selector: 'dv-job-list',
  imports: [RouterLink, FilterChips, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', '[attr.id]': 'anchor() || null' },
  template: `
    <div class="wrap">
      <div class="head">
        @if (heading()) {
          <h2 dvReveal>{{ heading() }} <sup>{{ jobs().length }}</sup></h2>
        }
        @if (branchOptions().length > 1) {
          <dv-filter-chips [label]="s().branch" [allLabel]="s().all" [options]="branchOptions()" [(value)]="branch" />
        }
      </div>
      <ul>
        @for (job of visible(); track job.id) {
          <li>
            <a [routerLink]="content.jobUrl(locale(), job)">
              <span class="title">{{ job.title }}</span>
              <span class="meta">
                @if (job.branch) {
                  <span>{{ job.branch.title }}</span>
                }
                @if (wl(job)) {
                  <span>{{ wl(job) }}</span>
                }
                <span>{{ job.location }}</span>
              </span>
              <span class="ar" aria-hidden="true">→</span>
            </a>
          </li>
        } @empty {
          <li class="empty">{{ s().noJobs }}</li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host { display: block; }
    .head { display: flex; justify-content: space-between; align-items: end; gap: 24px; flex-wrap: wrap; margin-bottom: 40px; }
    sup { font-size: 0.4em; color: var(--ember); vertical-align: super; letter-spacing: 0; }
    ul { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
    a { display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: 'title ar' 'meta ar'; gap: 8px 24px; align-items: center; padding: 26px 8px; border-bottom: 1px solid var(--line); text-decoration: none; position: relative; isolation: isolate; }
    a::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, var(--haze), rgb(255 217 176 / 0.35)); transform: scaleY(0); transform-origin: bottom; transition: transform var(--t3) var(--out); }
    a:hover::before, a:focus-visible::before { transform: none; }
    .title { grid-area: title; font: 600 clamp(19px, 2vw, 24px)/1.25 var(--display); letter-spacing: -0.015em; }
    .meta { grid-area: meta; display: flex; flex-wrap: wrap; gap: 4px 18px; color: var(--soft); font-size: 15px; }
    .ar { grid-area: ar; font-size: 24px; transition: transform var(--t3) var(--out); }
    a:hover .ar { transform: translateX(6px); }
    .empty { padding: 26px 8px; color: var(--soft); }
  `,
})
export class JobList {
  protected readonly content = inject(ContentService);
  readonly locale = input.required<Locale>();
  readonly heading = input<string | null>();
  /** Branch ids to show; empty = all. */
  readonly branches = input<(number | { id: number })[] | null>([]);
  readonly anchor = input<string | null>();

  protected readonly s = computed(() => t(this.locale()));
  protected readonly branch = signal<string | null>(null);
  protected readonly wl = workload;
  protected readonly jobs = computed(() => {
    const ids = (this.branches() ?? []).map((b) => (typeof b === 'number' ? b : b.id));
    return this.content.locale(this.locale()).jobs.filter((j) => !ids.length || (j.branch && ids.includes(j.branch.id)));
  });
  protected readonly branchOptions = computed(() => {
    const keys = new Set(this.jobs().map((j) => j.branch?.key));
    return this.content.locale(this.locale()).branches.filter((b) => keys.has(b.key));
  });
  protected readonly visible = computed(() => this.jobs().filter((j) => !this.branch() || j.branch?.key === this.branch()));
}
