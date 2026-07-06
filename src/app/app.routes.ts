import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'admin-books',
    loadChildren: () => import('./features/boocksAdmin/admin-books.routes').then(m => m.adminBooksRoutes)
  },
  {
    path: '**',
    redirectTo: 'admin-books',
  }
];
