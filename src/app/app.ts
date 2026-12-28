import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { sidebarConfig } from './app.const';
import { AdminStatisticsService } from './data-access/statistics/admin-statistics.service';
import { Header } from './shared/ui/header/header';
import { Loading } from './shared/ui/loading/loading';
import { Sidebar } from './shared/ui/sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar, ConfirmDialog, Loading, ToastModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly adminStatisticsService = inject(AdminStatisticsService);

  protected readonly sidebarConfig = computed(() =>
    sidebarConfig(this.adminStatisticsService.statistics()),
  );
}
