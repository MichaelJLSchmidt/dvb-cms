import { Routes } from '@angular/router';
import { JOB_BASE } from './content/i18n';
import { CmsPage } from './pages/cms-page';
import { JobPage } from './pages/job-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'de' },
  { path: `:lang/${JOB_BASE.de}/:slug`, component: JobPage },
  { path: `:lang/${JOB_BASE.fr}/:slug`, component: JobPage },
  { path: '**', component: CmsPage },
];
