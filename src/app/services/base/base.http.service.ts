import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { MyErrorHandler } from '../error.handler.service';
import { ResponseDTO } from '../../dtos';

@Injectable({ providedIn: 'root' })
export class BaseHttpService<T> {
  constructor(
    public http: HttpClient,
    public myErr: MyErrorHandler
  ) {}

  public get<U>(url: string): Observable<U> {
    return this.http.get<ResponseDTO<U>>(url).pipe(
      map(res => res.dto),
      catchError(this.handleError)
    );
  }

  public getList<U>(path: string): Observable<U[]> {
    return this.http.get<ResponseDTO<U[]>>(path).pipe(
      map(res => res.dto),
      catchError(this.handleError)
    );
  }

  public getListUrl<U>(path: string): Observable<U[]> {
    return this.http.get<ResponseDTO<U[]>>(path).pipe(
      map(res => res.dto),
      catchError(this.handleError)
    );
  }

  public getByParam<U>(url: string, httpParams: HttpParams): Observable<U> {
    return this.http.get<ResponseDTO<U>>(url, {
      params: httpParams,
      responseType: 'json'
    }).pipe(
      map(res => res.dto),
      catchError(this.handleError)
    );
  }

  public post<U>(url: string, data: any, token?: string): Observable<U> {
    return this.http.post<ResponseDTO<U>>(url, data).pipe(
      map(res => res.dto),
      catchError(this.handleError)
    );
  }

  public postList<U>(url: string, data: any, token?: string): Observable<U[]> {
    return this.http.post<ResponseDTO<U[]>>(url, data).pipe(
      map(res => res.dto),
      catchError(this.handleError)
    );
  }

  public put<U>(url: string, data: any, token?: string): Observable<U> {
    return this.http.put<ResponseDTO<U>>(url, data).pipe(
      map(res => res.dto),
      catchError(this.handleError)
    );
  }

  public delete<U>(url: string): Observable<U> {
    return this.http.delete<ResponseDTO<U>>(url).pipe(
      map(res => res.dto),
      catchError(this.handleError)
    );
  }

  private handleError(error: Response | any) {
    let errMsg: string;
    if (error instanceof Response) {
      const body = error.json() || '';
      const err = JSON.stringify(body);
      errMsg = `${error.status} - ${error.statusText || ''} ${err}`;
    } else {
      errMsg = error.error?.message ? error.error.message : error.toString();
    }
    return throwError(() => errMsg);
  }
}
