import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { generateHttpParams } from '../../shared/utils/helpers/generate-http-params';
import { Page } from '../common/page.model';
import { AdminProductSummary, CreateProductRequest, Product, ProductQuery } from './products.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = environment.apiUrl;

  public getProducts(query: ProductQuery): Observable<Page<AdminProductSummary>> {
    const params = generateHttpParams(query);

    return this.http.get<Page<AdminProductSummary>>(`${this.apiUrl}/admin/products`, { params });
  }

  public createProduct(request: CreateProductRequest): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/admin/products`, request);
  }
}
