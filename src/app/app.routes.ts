import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { ADMIN_ROUTES } from './admin/admin.routes';
export const routes: Routes = [
  { path: 'admin', loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES) },
  { path: '', loadChildren: () => import('./public/public.routes').then(m => m.PUBLIC_ROUTES) },
  { path: '', loadChildren: () => import('./auth/auth.routes').then(m => m.AUTH_ROUTES) },
  { path: 'account', canActivate: [authGuard], loadChildren: () => import('./private/private.routes').then(m => m.PRIVATE_ROUTES) },
  { path: '**', redirectTo: '' }
];
