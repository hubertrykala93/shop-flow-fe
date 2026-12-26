import { Component, computed, inject } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { AdminStatsService } from '../../data-access/statistics/admin-stats.service';
import { Icon } from '../../shared/ui/icon/icon';

@Component({
  imports: [ButtonDirective, RippleModule, Icon],
  selector: 'app-products',
  styleUrl: './products.scss',
  templateUrl: './products.html',
})
export default class Products {
  private readonly adminStatsService = inject(AdminStatsService);

  protected readonly statistics = computed(() => this.adminStatsService.statistics());
}
