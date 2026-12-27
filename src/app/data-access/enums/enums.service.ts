import { httpResource } from '@angular/common/http';
import { computed, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { EnumResponse } from './enums.model';

@Injectable({ providedIn: 'root' })
export class EnumsService {
  private readonly enumsResource = httpResource<EnumResponse>(
    () => ({
      url: `${this.apiUrl}/enums`,
    }),
    {
      defaultValue: { vatRates: [], productStatuses: [], productStockVariants: [] },
    },
  );

  public readonly vatRates = computed(() => this.enumsResource.value().vatRates);
  public readonly productStatuses = computed(() => this.enumsResource.value().productStatuses);
  public readonly productStockVariants = computed(
    () => this.enumsResource.value().productStockVariants,
  );

  private readonly apiUrl = environment.apiUrl;
}
