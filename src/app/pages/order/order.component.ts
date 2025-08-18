import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { OrderService } from '../../services/Order.service';
import { OrderDTO } from '../../dtos';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [
    CommonModule,
    NzTableModule,
    NzCardModule,
    NzTagModule,
    NzButtonModule,
    NzSpinModule
  ],
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss']
})
export class OrderComponent implements OnInit, OnDestroy {
  orders: OrderDTO[] = [];
  loading = false;
  private expanded = new Set<number>();
  private sub?: Subscription;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.fetchOrders();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  fetchOrders(): void {
    this.loading = true;
    this.sub = this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders ?? [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching orders:', err);
        this.loading = false;
      }
    });
  }

  toggleExpand(id?: number) {
    if (id == null) return;
    if (this.expanded.has(id)) {
      this.expanded.delete(id);
    } else {
      this.expanded.add(id);
    }
  }

  isExpanded(id?: number): boolean {
    return id != null && this.expanded.has(id);
  }

  statusColor(status?: string): string {
    switch (status) {
      case 'PENDIENTE': return 'orange';
      case 'LISTO': return 'blue';
      case 'PAGADO': return 'green';
      case 'ENVIADO': return 'cyan';
      case 'CANCELADO': return 'red';
      default: return 'default';
    }
  }
}
