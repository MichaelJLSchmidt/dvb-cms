import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Image } from '../content/types';
import { Reveal } from '../shared/reveal.directive';

@Component({
  selector: 'dv-media',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band tight', '[attr.id]': 'anchor() || null' },
  template: `
    @if (image(); as img) {
      <figure class="wrap" dvReveal>
        <img [src]="img.wide" [alt]="img.alt" [attr.width]="img.width" [attr.height]="img.height" loading="lazy" />
        @if (caption()) {
          <figcaption>{{ caption() }}</figcaption>
        }
      </figure>
    }
  `,
  styles: `
    :host { display: block; }
    figure { margin: 0 auto; }
    img { width: 100%; border-radius: 28px; }
    figcaption { margin-top: 12px; font-size: 15px; color: var(--soft); }
  `,
})
export class Media {
  readonly image = input<Image | null>();
  readonly caption = input<string | null>();
  readonly anchor = input<string | null>();
}
