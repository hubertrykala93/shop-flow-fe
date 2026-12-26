import { httpResource } from '@angular/common/http';
import { computed, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { EnumResponse } from './enums.model';

@Injectable({ providedIn: 'root' })
export class EnumsService {
  private readonly enums = httpResource<EnumResponse>(
    () => ({
      url: this.apiUrl + '/enums',
      method: 'GET',
    }),
    {
      defaultValue: { vatRates: [], productStatuses: [] },
    },
  );

  public readonly vatRates = computed(() => this.enums.value().vatRates);
  public readonly productStatuses = computed(() => this.enums.value().productStatuses);

  private readonly apiUrl = environment.apiUrl;
}
