import { Routes } from '@angular/router';
import {AuthGuard} from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'home',
    canActivate: [AuthGuard],
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'product',
    canActivate: [AuthGuard],
    loadComponent: () => import('./pages/product/product.component').then((m) => m.ProductsComponent),
  },
  {
    path: 'product/:id',
    canActivate: [AuthGuard],
    loadComponent: () => import('./pages/product-detail/product-detail.component').then((m) => m.ProductDetailComponent),
  }
];
