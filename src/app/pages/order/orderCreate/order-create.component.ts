import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { CustomerDTO, OrderDetailDTO, OrderDTO, ProductoDTO } from '../../../dtos';
import { CustomerService, OrderService } from '../../../services';
import { ProductService } from '../../../services/Product.service';
import { OrderStatusEnum } from '../../../enums';
import { combineLatest, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { ProductSelectionComponent } from '../../product/product-selection.component';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-create-order',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    NzFormModule,
    NzSelectModule,
    NzDatePickerModule,
    NzInputModule,
    NzButtonModule,
    NzSpinModule,
    ProductSelectionComponent
  ],
  templateUrl: './order-create.component.html'
})
export class OrderCreateComponent implements OnInit, OnDestroy {
  form: FormGroup;
  customers: CustomerDTO[] = [];
  products: ProductoDTO[] = [];
  loading = false;
  details: OrderDetailDTO[] = [];
  totalAmount = 0;
  private customerSubscription: Subscription | null = null;
  private baseUrl = 'http://localhost:8089';

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private productService: ProductService,
    private orderService: OrderService,
    private router: Router,
    private msg: NzMessageService
  ) {
    this.form = this.fb.group({
      customer_id: [null],
      order_date: [new Date()],
      number: [this.generateNumber()],
    });
  }

  ngOnInit() {
    const customers$ = this.customerService
      .getListUrl<CustomerDTO>('http://localhost:8089/api/customer');
  
    this.customerSubscription = combineLatest([
      customers$,
      this.customerService.selectedCustomer$
    ]).subscribe(([customers, selected]) => {
      this.customers = customers;
      if (selected) {
        const exists = customers.some(c => c.id === selected.id);
        if (!exists) {
          this.customers = [selected, ...customers];
        }
        this.form.patchValue({ customer_id: selected.id });
      }
    });

    this.productService.listAll().subscribe({
      next: (p) => this.products = p,
      error: (err) => console.error(err)
    });  
  }

  ngOnDestroy() {
    if (this.customerSubscription) {
      this.customerSubscription.unsubscribe();
    }
  }

  onDetailsChange(details: OrderDetailDTO[]) {
    this.details = details;
    this.recalcTotal();
  }

  recalcTotal() {
    this.totalAmount = this.details.reduce((s, d) => s + (d.subTotal ?? 0), 0);
  }

  generateNumber() {
    return Math.floor(Date.now() / 1000);
  }

  save() {
    if (!this.form.value.customer_id) {
      this.msg.warning('Seleccione un cliente');
      return;
    }

    const customer: CustomerDTO = this.customerService.getSelectedCustomer() ?? new CustomerDTO({id: this.form.value.customer_id});

    const order: OrderDTO = {
      customer: customer,
      orderDate: (this.form.value.order_date as Date).toISOString(),
      totalAmount: this.totalAmount,
      status: OrderStatusEnum.PENDIENTE
    };
    const payload = { order, details: this.details };

    this.loading = true;
    this.orderService.post<any>(`${this.baseUrl}/api/order/create`, payload).subscribe({
      next: () => {
        this.loading = false;
        this.customerService.setSelectedCustomer(null);
        this.router.navigate(['/orders']);
        this.msg.success('Pedido creado exitosamente!');
      },
      error: (err) => {
        this.loading = false;
        this.msg.error('Error al crear pedido: ' + err);
      }
    });
  }
}
