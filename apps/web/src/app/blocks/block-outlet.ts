import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Block, Locale } from '../content/types';
import { CardGrid } from './card-grid';
import { Contact } from './contact';
import { Cta } from './cta';
import { Faq } from './faq';
import { Hero } from './hero';
import { JobList } from './job-list';
import { JobTeaser } from './job-teaser';
import { Media } from './media';
import { Reference } from './reference';
import { Stats } from './stats';
import { TeamGrid } from './team-grid';
import { Text } from './text';

/** Renders the CMS blocks of a page; each Payload block maps to one dv-* component. */
@Component({
  selector: 'dv-blocks',
  imports: [CardGrid, Contact, Cta, Faq, Hero, JobList, JobTeaser, Media, Reference, Stats, TeamGrid, Text],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (b of blocks(); track b.id) {
      @let x = $any(b);
      @switch (b.blockType) {
        @case ('hero') {
          <dv-hero [eyebrow]="x.eyebrow" [heading]="x.heading" [lead]="x.lead" [primary]="x.primary" [secondary]="x.secondary" [variant]="x.variant" [anchor]="b.anchor" />
        }
        @case ('text') {
          <dv-text [heading]="x.heading" [bodyHtml]="x.bodyHtml" [anchor]="b.anchor" />
        }
        @case ('media') {
          <dv-media [image]="x.image" [caption]="x.caption" [anchor]="b.anchor" />
        }
        @case ('stats') {
          <dv-stats [heading]="x.heading" [items]="x.items ?? []" [anchor]="b.anchor" />
        }
        @case ('cardGrid') {
          <dv-card-grid [heading]="x.heading" [cards]="x.cards ?? []" [anchor]="b.anchor" />
        }
        @case ('reference') {
          <dv-reference [customer]="x.customer" [logo]="x.logo" [quote]="x.quote" [author]="x.author" [bodyHtml]="x.bodyHtml" [anchor]="b.anchor" />
        }
        @case ('jobList') {
          <dv-job-list [locale]="locale()" [heading]="x.heading" [branches]="x.branches" [anchor]="b.anchor" />
        }
        @case ('jobTeaser') {
          <dv-job-teaser [locale]="locale()" [heading]="x.heading" [text]="x.text" [link]="x.link" [anchor]="b.anchor" />
        }
        @case ('teamGrid') {
          <dv-team-grid [locale]="locale()" [heading]="x.heading" [showFilter]="x.showFilter ?? true" [anchor]="b.anchor" />
        }
        @case ('faq') {
          <dv-faq [heading]="x.heading" [items]="x.items ?? []" [anchor]="b.anchor" />
        }
        @case ('contact') {
          <dv-contact [locale]="locale()" [heading]="x.heading" [text]="x.text" [anchor]="b.anchor" />
        }
        @case ('cta') {
          <dv-cta [heading]="x.heading" [text]="x.text" [link]="x.link" [anchor]="b.anchor" />
        }
      }
    }
  `,
  styles: `:host { display: block; }`,
})
export class BlockOutlet {
  readonly blocks = input<Block[]>([]);
  readonly locale = input.required<Locale>();
}
