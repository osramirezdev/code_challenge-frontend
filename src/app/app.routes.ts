import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '/customers' },
  { path: 'orders', loadChildren: () => import('./pages/order/order.routes').then(m => m.ORDER_ROUTES) },
  { path: 'customers', loadChildren: () => import('./pages/customers/customer.routes').then(m => m.CUSTOMER_ROUTES) }
];
