import { Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

let observer: IntersectionObserver | undefined;

/**
 * Fades and lifts an element in when it scrolls into view. Without JavaScript (or with
 * reduced motion) the content is simply visible; see `.js .reveal` in styles.css.
 */
@Directive({
  selector: '[dvReveal]',
  host: { class: 'reveal', '[style.--delay]': 'delay() + "ms"' },
})
export class Reveal {
  readonly delay = input(0, { alias: 'dvReveal', transform: (v: unknown) => Number(v) || 0 });

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement;
    afterNextRender(() => {
      observer ??= new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add('in');
            observer!.unobserve(e.target);
          }),
        { rootMargin: '0px 0px -8% 0px' },
      );
      observer.observe(el);
    });
  }
}
