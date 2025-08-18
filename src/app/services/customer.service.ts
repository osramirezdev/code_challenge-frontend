import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LocalStorageService, SessionStorageService, LocalStorage, SessionStorage } from 'angular-web-storage';
import { BaseHttpService } from './base/base.http.service';
import { MyErrorHandler } from './error.handler.service';
import { CustomerDTO } from '../dtos/Customer.dto';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService extends BaseHttpService<CustomerDTO> {

  private selectedCustomer = new BehaviorSubject<CustomerDTO | null>(null);

  constructor(
    public $http: HttpClient,
    private $storage: LocalStorageService,
    public myError: MyErrorHandler
  ) {
    super($http, myError);
  }

  get selectedCustomer$(): Observable<CustomerDTO | null> {
    return this.selectedCustomer.asObservable();
  }

  setSelectedCustomer(customer: CustomerDTO | null) {
    this.selectedCustomer.next(customer);
  }

  getSelectedCustomer(): CustomerDTO | null {
    return this.selectedCustomer.value;
  }
};