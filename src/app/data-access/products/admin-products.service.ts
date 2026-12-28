import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { generateHttpParams } from '../../shared/utils/helpers/generate-http-params';
import { Page } from '../common/page.model';
import { AdminProductQuery, AdminProductSummary, Product, ProductRequest } from './products.model';

@Injectable({ providedIn: 'root' })
export class AdminProductsService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/admin/products`;

  public getAll(query: AdminProductQuery): Observable<Page<AdminProductSummary>> {
    const params = generateHttpParams(query);

    return this.http.get<Page<AdminProductSummary>>(this.apiUrl, { params });
  }

  public create(request: ProductRequest): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, request);
  }

  public update(id: string, request: ProductRequest): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, request);
  }

  public delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  public publish(id: string): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/${id}/publish`, {});
  }

  public draft(id: string): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/${id}/draft`, {});
  }

  public archive(id: string): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/${id}/archive`, {});
  }
}
