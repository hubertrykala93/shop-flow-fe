import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'admin/products',
    loadComponent: () => import('./features/admin/products/products'),
  },
];
