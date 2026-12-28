import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { AdminStatistics } from './admin-statistics.model';

@Injectable({ providedIn: 'root' })
export class AdminStatisticsService {
  private readonly apiUrl = environment.apiUrl;

  private readonly statisticsResource = httpResource<AdminStatistics>(
    () => `${this.apiUrl}/admin/stats`,
    { defaultValue: { products: 0, categories: 0, lowStockProducts: 0 } },
  );

  public readonly statistics = this.statisticsResource.value;

  public reloadStatistics(): void {
    this.statisticsResource.reload();
  }
}
