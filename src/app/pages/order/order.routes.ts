import { Routes } from '@angular/router';
import { OrderComponent } from './order.component';
import { OrderCreateComponent } from './orderCreate/order-create.component';

export const ORDER_ROUTES: Routes = [
  {
    path: '',
    component: OrderComponent
  },
  { path: 'create', component: OrderCreateComponent }
];
