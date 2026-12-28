import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { CategoryTree } from './category.model';

@Injectable({ providedIn: 'root' })
export class AdminCategoriesService {
  private readonly categoryResource = httpResource<CategoryTree[]>(
    () => ({
      url: this.apiUrl,
    }),
    { defaultValue: [] },
  );

  public readonly categories = this.categoryResource.value;

  private readonly apiUrl = `${environment.apiUrl}/admin/categories`;
}
