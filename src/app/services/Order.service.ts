import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { OrderDTO } from '../dtos';
import { BaseHttpService } from './base/base.http.service';
import { LocalStorageService } from 'angular-web-storage';
import { MyErrorHandler } from './error.handler.service';

@Injectable({
  providedIn: 'root',
})
export class OrderService extends BaseHttpService<OrderDTO>  {
  private orders: Array<OrderDTO> = [];
  private ordersSubject = new BehaviorSubject<OrderDTO[]>([]);
   private baseUrl = 'http://localhost:8089/api/order';

  constructor(
    public $http: HttpClient,
    private $storage: LocalStorageService,
    public myError: MyErrorHandler
  ) {
    super($http, myError);
  }

  get orders$(): Observable<OrderDTO[]> {
    return this.ordersSubject.asObservable();
  }

  fetchOrders(): void {
    console.log("pidiendo ordenes")
    this.getListUrl<OrderDTO>(`${this.baseUrl}/`).subscribe({
      next: (response) => {
        console.log("ordenes", response)
        this.orders = response;
        this.ordersSubject.next(this.orders);
      },
      error: (err) => console.error('Error al obtener órdenes:', err),
    });
  }

  createOrder(): void {
    this.http.post<OrderDTO>(`${this.baseUrl}/create`, {}).subscribe({
      next: (newOrder) => {
        this.orders.push(newOrder);
        this.ordersSubject.next(this.orders);
      },
      error: (err) => console.error('Error al crear orden:', err),
    });
  }

  getOrders(): Observable<OrderDTO[]> {
    return this.get<OrderDTO[]>(`${this.baseUrl}`);
  }

}
