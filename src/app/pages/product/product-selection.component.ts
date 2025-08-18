import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { ProductoDTO } from '../../dtos/Producto.dto';
import { OrderDetailDTO } from '../../dtos/OrderDetail.dto';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, switchMap } from 'rxjs/operators';
import { ProductService } from '../../services/Product.service';
import { PriceListDTO } from '../../dtos';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { CommonModule } from '@angular/common';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NzSpinModule } from 'ng-zorro-antd/spin';

@Component({
  selector: 'app-product-selection',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzSpinModule,
    NzGridModule,
    NzCardModule,
    NzInputModule,
    NzButtonModule
  ],
  templateUrl: './product-selection.component.html'
})
export class ProductSelectionComponent implements OnInit, OnDestroy {
  @Input() products: ProductoDTO[] = [];
  @Output() itemsChange = new EventEmitter<OrderDetailDTO[]>();

  quantities = new Map<number, number>();
  unitPrices = new Map<number, number>();
  qtyChanged$ = new Subject<void>();
  sub!: Subscription;

  constructor(private productService: ProductService) { }

  ngOnInit() {
    this.sub = this.qtyChanged$.pipe(
      debounceTime(350),
      switchMap(() => {
        const categoryTotals = this.aggregateByCategory();
        return this.productService.getPricesByCat(categoryTotals);
      })
    ).subscribe((prices: PriceListDTO[]) => {
      (prices ?? []).forEach(p => {
        if (p.product?.id) {
          this.unitPrices.set(p.product.id, p.minPrice ?? 0);
        }
      });
      this.emitDetails();
    });
    this.qtyChanged$.next();
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  private aggregateByCategory(): { categoria_id: number, quantity: number }[] {
    const map = new Map<number, number>();
  
    this.products.forEach(prod => {
      const q = this.quantities.get(prod.id!) ?? 0;
      const catId = prod.categoria?.id ?? 0;
      map.set(catId, (map.get(catId) ?? 0) + q);
    });
  
    return Array.from(map.entries()).map(([categoria_id, quantity]) => ({ categoria_id, quantity }));
  }

  inc(p: ProductoDTO) {
    const id = p.id!;
    const current = this.quantities.get(id) ?? 0;
    this.quantities.set(id, current + 1);
    this.qtyChanged$.next();
    this.emitDetails();
  }

  dec(p: ProductoDTO) {
    const id = p.id!;
    const current = this.quantities.get(id) ?? 0;
    const next = Math.max(0, current - 1);
    this.quantities.set(id, next);
    this.qtyChanged$.next();
    this.emitDetails();
  }

  onQtyInput(p: ProductoDTO, value: number) {
    const id = p.id!;
    this.quantities.set(id, Math.max(0, Math.floor(value)));
    this.qtyChanged$.next();
    this.emitDetails();
  }

  private emitDetails() {
    const details: OrderDetailDTO[] = this.products.map(prod => {
      const qty = this.quantities.get(prod.id!) ?? 0;
      const unit = this.unitPrices.get(prod.id!) ?? 0;
      const orderDetail = new OrderDetailDTO({
        product: prod,
        quantity: qty,
        unitPrice: unit,
        subTotal: qty * unit,
      });
      return orderDetail;
    }).filter(d => d.quantity && d.quantity > 0);
  
    this.itemsChange.emit(details);
  }
}
