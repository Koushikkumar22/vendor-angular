import { Routes } from '@angular/router';
// Update the path below to the correct location of AuthGuard
import { AuthGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'admin',
  loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard').then(m => m.AdminDashboardComponent),
    canActivate: [AuthGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'vendor',
  loadComponent: () => import('./features/vendor/vendor-dashboard/vendor-dashboard').then(m => m.VendorDashboardComponent),
    canActivate: [AuthGuard],
    data: { roles: ['Vendor'] }
  },
  {
    path: 'leadership',
  loadComponent: () => import('./features/leadership/leadership-dashboard/leadership-dashboard').then(m => m.LeadershipDashboardComponent),
    canActivate: [AuthGuard],
    data: { roles: ['Leadership'] }
  },
  { path: '**', redirectTo: '/login' }
];