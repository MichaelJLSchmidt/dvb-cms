/**
 * The design-system blocks as framework-free Web Components (Angular Elements).
 * Any page can use them after loading dv-elements.js + styles.css, e.g.
 *   <dv-hero heading="Digital Value" lead="…" variant="dawn"></dv-hero>
 * Attributes are kebab-case (body-html); lists and links are set as JS properties.
 */
import { createApplication } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { provideRouter } from '@angular/router';
import type { Type } from '@angular/core';
import { CardGrid } from './app/blocks/card-grid';
import { Cta } from './app/blocks/cta';
import { Faq } from './app/blocks/faq';
import { Hero } from './app/blocks/hero';
import { Stats } from './app/blocks/stats';
import { Text } from './app/blocks/text';

const elements: Record<string, Type<unknown>> = {
  'dv-hero': Hero,
  'dv-text': Text,
  'dv-stats': Stats,
  'dv-card-grid': CardGrid,
  'dv-faq': Faq,
  'dv-cta': Cta,
};

createApplication({ providers: [provideRouter([])] }).then((app) => {
  for (const [tag, component] of Object.entries(elements)) {
    if (!customElements.get(tag)) customElements.define(tag, createCustomElement(component, { injector: app.injector }));
  }
});
