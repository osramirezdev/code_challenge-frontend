import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BaseHttpService } from './base/base.http.service';
import { MyErrorHandler } from './error.handler.service';
import { ProductoDTO } from '../dtos/Producto.dto';
import { PriceListDTO } from '../dtos';

@Injectable({ providedIn: 'root' })
export class ProductService extends BaseHttpService<ProductoDTO> {
  constructor(public $http: HttpClient, public myError: MyErrorHandler) {
    super($http, myError);
  }

  private baseUrl = 'http://localhost:8089';

  listAll() {
    return this.getList<ProductoDTO>(`${this.baseUrl}/api/product`);
  }

  getPricesForProduct(payload: { product_id: number, quantity: number }) {
    const params = new HttpParams()
      .set('productId', payload.product_id.toString())
      .set('quantity', payload.quantity.toString());
    return this.getByParam<PriceListDTO>('/api/price/by-product-and-quantity/', params);
  }

  getPricesByCat(payload: { categoria_id: number, quantity: number }[]) {
    return this.post<PriceListDTO[]>(`${this.baseUrl}/api/price/by-category-and-quantity/`, payload);
  }
}
