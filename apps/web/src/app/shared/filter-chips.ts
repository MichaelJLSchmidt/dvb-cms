import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/** Single-choice filter as a row of toggle buttons. `null` = all. */
@Component({
  selector: 'dv-filter-chips',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div role="group" [attr.aria-label]="label()">
      <button type="button" [attr.aria-pressed]="value() === null" (click)="value.set(null)">{{ allLabel() }}</button>
      @for (o of options(); track o.key) {
        <button type="button" [attr.aria-pressed]="value() === o.key" (click)="value.set(o.key)">{{ o.title }}</button>
      }
    </div>
  `,
  styles: `
    div { display: flex; gap: 8px; flex-wrap: wrap; }
    button { font: 600 15px var(--text); min-height: 44px; padding: 0 18px; border-radius: 22px; border: 1.5px solid var(--line); background: transparent; color: var(--ink); cursor: pointer;
      transition: background var(--t2) var(--out), color var(--t2) var(--out), border-color var(--t2) var(--out); }
    button:hover { border-color: var(--mist); }
    button[aria-pressed='true'] { background: var(--ink); border-color: var(--ink); color: var(--paper); }
  `,
})
export class FilterChips {
  readonly label = input.required<string>();
  readonly allLabel = input.required<string>();
  readonly options = input<{ key: string; title: string }[]>([]);
  readonly value = model<string | null>(null);
}
