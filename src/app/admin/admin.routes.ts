import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard.component';
import { adminGuard } from './admin.guard';
import { Router } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: 'login', redirectTo: '/login', pathMatch: 'full' },
  { path: '', component: AdminDashboardComponent, canActivate: [adminGuard] }
];
