import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { CategoryResponse } from './category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly categoryResource = httpResource<CategoryResponse[]>(
    () => ({
      url: `${this.apiUrl}/categories`,
    }),
    { defaultValue: [] },
  );

  public readonly categories = this.categoryResource.value;

  private readonly apiUrl = environment.apiUrl;
}
