import { Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** Counts the number inside a value like "300+" up from 0 once it becomes visible. */
@Directive({ selector: '[dvCountUp]' })
export class CountUp {
  readonly dvCountUp = input.required<string>();

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement;
    afterNextRender(() => {
      const match = this.dvCountUp().match(/^(\D*)(\d+)(.*)$/);
      if (!match || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const [, before, digits, after] = match;
      const target = Number(digits);
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const startTime = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - startTime) / 1400, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = `${before}${Math.round(target * eased)}${after}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      io.observe(el);
    });
  }
}
