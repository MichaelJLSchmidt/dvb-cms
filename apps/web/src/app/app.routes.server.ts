import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { ContentService } from './content/content.service';
import { JOB_BASE } from './content/i18n';

/** Everything is prerendered to static HTML for GitHub Pages; the list of URLs comes from the CMS content. */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: `:lang/${JOB_BASE.de}/:slug`,
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => inject(ContentService).jobSlugs('de').map((slug) => ({ lang: 'de', slug })),
  },
  {
    path: `:lang/${JOB_BASE.fr}/:slug`,
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => inject(ContentService).jobSlugs('fr').map((slug) => ({ lang: 'fr', slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      const content = inject(ContentService);
      return (['de', 'fr'] as const).flatMap((l) => [l, ...content.pagePaths(l).map((p) => `${l}/${p}`)]).concat('404').map((p) => ({ '**': p }));
    },
  },
];
