import { Routes } from '@angular/router';

/**
 * Rotas da aplicação. Todas as páginas são standalone e carregadas
 * de forma lazy para manter o bundle inicial enxuto.
 */
export const routes: Routes = [
  {
    path: 'criancas',
    loadComponent: () =>
      import('./pages/children/children.page').then((m) => m.ChildrenPage),
  },
  {
    path: 'criancas/nova',
    loadComponent: () =>
      import('./pages/child-form/child-form.page').then((m) => m.ChildFormPage),
  },
  {
    path: 'criancas/:id',
    loadComponent: () =>
      import('./pages/child-detail/child-detail.page').then(
        (m) => m.ChildDetailPage,
      ),
  },
  {
    path: 'criancas/:id/editar',
    loadComponent: () =>
      import('./pages/child-form/child-form.page').then((m) => m.ChildFormPage),
  },
  {
    path: 'campanhas',
    loadComponent: () =>
      import('./pages/campaigns/campaigns.page').then((m) => m.CampaignsPage),
  },
  {
    path: 'vacinas',
    loadComponent: () =>
      import('./pages/vaccines/vaccines.page').then((m) => m.VaccinesPage),
  },
  {
    path: 'vacinas/:id',
    loadComponent: () =>
      import('./pages/vaccine-detail/vaccine-detail.page').then(
        (m) => m.VaccineDetailPage,
      ),
  },
  { path: '', redirectTo: 'criancas', pathMatch: 'full' },
  { path: '**', redirectTo: 'criancas' },
];
