import { Component, OnInit, OnDestroy, NO_ERRORS_SCHEMA } from '@angular/core';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { CustomerDTO, OrderDTO } from '../../dtos';
import { CommonModule } from '@angular/common';
import { CustomerService, OrderService } from '../../services';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule, NzCardModule, NzDescriptionsModule, NzDescriptionsModule, NzGridModule, NzSpinModule],
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss']
})
export class CustomerComponent implements OnInit, OnDestroy {
  customers: CustomerDTO[] = [];
  loading: boolean = false;
  creatingFor: number | null = null;
  intervalId: any;

  constructor(
    private customerService: CustomerService,
    private orderService: OrderService,
    private router: Router,
    private msg: NzMessageService
  ) { }

  ngOnInit(): void {
    this.fetchCustomers();
    this.intervalId = setInterval(() => this.fetchCustomers(), 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  fetchCustomers(): void {
    console.log('trayendo customers')
    this.loading = true;
    this.customerService.getListUrl<CustomerDTO>('http://localhost:8089/api/customer').subscribe({
      next: (customers) => {
        console.log("customers", customers)
        this.customers = customers;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching customers:', error);
        this.loading = false;
      }
    });
  }

  createOrder(customer: CustomerDTO) {
    this.customerService.setSelectedCustomer(customer);
    this.router.navigate(['/orders/create']);
  }

}
