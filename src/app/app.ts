import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { sidebarConfig } from './app.const';
import { AdminStatsService } from './data-access/statistics/admin-stats.service';
import { Sidebar } from './shared/sidebar/sidebar';
import { Header } from './shared/ui/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly adminStatsService = inject(AdminStatsService);

  protected readonly sidebarConfig = computed(() =>
    sidebarConfig(this.adminStatsService.statistics()),
  );
}
