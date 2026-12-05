import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CountUp } from '../shared/count-up.directive';
import { Reveal } from '../shared/reveal.directive';

@Component({
  selector: 'dv-stats',
  imports: [CountUp, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band tight', '[attr.id]': 'anchor() || null' },
  template: `
    <div class="wrap">
      @if (heading()) {
        <h2 dvReveal>{{ heading() }}</h2>
      }
      <dl>
        @for (item of items(); track $index) {
          <div [dvReveal]="$index * 100">
            <dt>{{ item.label }}</dt>
            <dd [dvCountUp]="item.value">{{ item.value }}</dd>
          </div>
        }
      </dl>
    </div>
  `,
  styles: `
    :host { display: block; }
    h2 { margin-bottom: 40px; }
    dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 32px; margin: 0; }
    dl > div { display: flex; flex-direction: column-reverse; border-top: 1px solid var(--line); padding-top: 24px; }
    dd { margin: 0; font: 700 clamp(52px, 7vw, 88px)/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums;
      background: linear-gradient(100deg, var(--night) 30%, var(--blue) 60%, var(--ember)); -webkit-background-clip: text; background-clip: text; color: transparent; }
    dt { margin-top: 10px; color: var(--soft); }
  `,
})
export class Stats {
  readonly heading = input<string | null>();
  readonly items = input<{ value: string; label: string }[]>([]);
  readonly anchor = input<string | null>();
}
