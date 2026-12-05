import { Directive, computed, inject, input } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { Router } from '@angular/router';

/**
 * One link directive for CMS content: internal paths ("/de/kontakt#form") go through the router
 * (and get the GitHub Pages base path), everything else is a normal external link.
 */
@Directive({
  selector: 'a[dvHref]',
  host: {
    '[attr.href]': 'url()',
    '[attr.target]': "internal() ? null : '_blank'",
    '[attr.rel]': "internal() ? null : 'noopener'",
    '(click)': 'navigate($event)',
  },
})
export class DvHref {
  private readonly router = inject(Router);
  private readonly location = inject(LocationStrategy);

  readonly dvHref = input<string | null | undefined>('');
  protected readonly internal = computed(() => (this.dvHref() ?? '').startsWith('/'));
  protected readonly url = computed(() => {
    const href = this.dvHref() ?? '';
    return this.internal() ? this.location.prepareExternalUrl(href) : href || null;
  });

  protected navigate(event: MouseEvent): void {
    if (!this.internal() || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    void this.router.navigateByUrl(this.dvHref()!);
  }
}
