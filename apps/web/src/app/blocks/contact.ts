import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ContentService } from '../content/content.service';
import type { Locale } from '../content/types';
import { Reveal } from '../shared/reveal.directive';

@Component({
  selector: 'dv-contact',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', '[attr.id]': 'anchor() || null' },
  template: `
    <div class="wrap grid">
      <div dvReveal>
        @if (heading()) {
          <h2>{{ heading() }}</h2>
        }
        @if (text()) {
          <p class="lead">{{ text() }}</p>
        }
      </div>
      <dl dvReveal="120">
        <div><dt>Adresse</dt><dd class="addr">{{ c().address }}</dd></div>
        @if (c().phone) {
          <div><dt>Telefon</dt><dd><a class="ln" [href]="'tel:' + c().phone!.replaceAll(' ', '')">{{ c().phone }}</a></dd></div>
        }
        @if (c().email) {
          <div><dt>E-Mail</dt><dd><a class="ln" [href]="'mailto:' + c().email">{{ c().email }}</a></dd></div>
        }
        @if (c().supportPhone) {
          <div><dt>Support</dt><dd><a class="ln" [href]="'tel:' + c().supportPhone!.replaceAll(' ', '')">{{ c().supportPhone }}</a></dd></div>
        }
      </dl>
    </div>
  `,
  styles: `
    :host { display: block; }
    .grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(32px, 6vw, 96px); }
    @media (max-width: 820px) { .grid { grid-template-columns: 1fr; } }
    dl { margin: 0; border-top: 1px solid var(--line); }
    dl div { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--line); }
    dt { color: var(--soft); }
    dd { margin: 0; font-size: 19px; }
    .addr { white-space: pre-line; }
    a { text-decoration: none; }
  `,
})
export class Contact {
  private readonly content = inject(ContentService);
  readonly locale = input.required<Locale>();
  readonly heading = input<string | null>();
  readonly text = input<string | null>();
  readonly anchor = input<string | null>();
  protected readonly c = computed(() => this.content.locale(this.locale()).site.contact);
}
