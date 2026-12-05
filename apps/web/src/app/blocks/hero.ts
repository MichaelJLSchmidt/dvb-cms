import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { Link } from '../content/types';
import { DvHref } from '../shared/link.directive';

/** Opening block. «dawn» = grainy sunrise gradient with pulse rings; the title rises word by word. */
@Component({
  selector: 'dv-hero',
  imports: [DvHref],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'variant()', '[class.grain]': "variant() !== 'paper'", '[attr.id]': 'anchor() || null' },
  template: `
    @if (variant() === 'dawn') {
      <div class="pulse" aria-hidden="true"><b></b><i></i><i></i><i></i></div>
    }
    <div class="in">
      @if (eyebrow()) {
        <p class="eyebrow">{{ eyebrow() }}</p>
      }
      <h1>
        @for (word of words(); track $index) {
          <span class="w"><span [style.animation-delay.ms]="$index * 55">{{ word }}</span></span>{{ ' ' }}
        }
      </h1>
      @if (lead() || primary()?.label) {
        <div class="sub">
          @if (lead()) {
            <p>{{ lead() }}</p>
          }
          <div class="actions">
            @if (primary()?.label) {
              <a class="btn" [class.dark]="variant() === 'paper'" [dvHref]="primary()!.href">{{ primary()!.label }} <span class="ar" aria-hidden="true">→</span></a>
            }
            @if (secondary()?.label) {
              <a class="btn line" [dvHref]="secondary()!.href">{{ secondary()!.label }}</a>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: grid; position: relative; overflow: hidden; padding: 132px var(--gutter) clamp(48px, 8vw, 104px); }
    :host(.dawn), :host(.night) { color: var(--paper); min-height: min(92svh, 860px); align-items: end; }
    :host(.dawn) { background: var(--dawn); }
    :host(.night) { background: linear-gradient(160deg, #031e2f 0%, #0b2b42 60%, #123f5c 100%); }
    :host(.paper) { background: var(--paper); padding-top: clamp(150px, 18vw, 220px); padding-bottom: clamp(40px, 6vw, 72px); }
    .in { position: relative; z-index: 3; max-width: 1320px; width: 100%; margin: 0 auto; }
    .eyebrow { color: inherit; opacity: 0.8; margin: 0 0 22px; animation: fade var(--t4) var(--out) both; }
    h1 { font-size: clamp(44px, 7.4vw, 104px); letter-spacing: -0.04em; line-height: 1; max-width: 16ch; }
    :host(.paper) h1 { font-size: clamp(40px, 6vw, 80px); }
    .w { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.08em; margin-bottom: -0.08em; }
    .w > span { display: inline-block; animation: rise var(--t4) var(--out) both; }
    .sub { display: flex; gap: 24px 48px; align-items: center; flex-wrap: wrap; margin-top: 36px; animation: fade var(--t4) var(--out) 420ms both; }
    .sub p { margin: 0; font-size: clamp(17px, 1.5vw, 20px); max-width: 46ch; opacity: 0.86; }
    :host(.paper) .sub p { color: var(--soft); opacity: 1; }
    .actions { display: flex; gap: 12px; flex-wrap: wrap; }
  `,
})
export class Hero {
  readonly eyebrow = input<string | null>();
  readonly heading = input.required<string>();
  readonly lead = input<string | null>();
  readonly primary = input<Link | null>();
  readonly secondary = input<Link | null>();
  readonly variant = input<'dawn' | 'night' | 'paper'>('dawn');
  readonly anchor = input<string | null>();
  protected readonly words = computed(() => this.heading().split(/\s+/).filter(Boolean));
}
