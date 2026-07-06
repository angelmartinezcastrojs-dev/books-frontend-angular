import { Routes } from "@angular/router";
import { AdminBooksLayout } from "./layout/adminBooksLayout/adminBooksLayout";
import Books from "./pages/books/books";

export const adminBooksRoutes: Routes = [
  {
    path: '',
    component: AdminBooksLayout,
    children: [
      {
        path: 'books',
        component: Books
      },
      {
        path: 'categories',
        loadComponent: () => import('./pages/categories/categories')
      },
      {
        path: '**',
        redirectTo: 'books',
      }
    ]
  }
];
