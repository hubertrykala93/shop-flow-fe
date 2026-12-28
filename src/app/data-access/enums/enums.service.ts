import { httpResource } from '@angular/common/http';
import { computed, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Enums } from './enums.model';

@Injectable({ providedIn: 'root' })
export class EnumsService {
  private readonly enumsResource = httpResource<Enums>(
    () => ({
      url: `${this.apiUrl}/enums`,
    }),
    {
      defaultValue: { vatRates: [], productStatuses: [], stockLevels: [] },
    },
  );

  public readonly vatRates = computed(() => this.enumsResource.value().vatRates);
  public readonly productStatuses = computed(() => this.enumsResource.value().productStatuses);
  public readonly stockLevels = computed(() => this.enumsResource.value().stockLevels);

  private readonly apiUrl = environment.apiUrl;
}
