import { Component, inject } from '@angular/core';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { LoadingService } from '../../utils/services/loading.service';

@Component({
  imports: [ProgressSpinnerModule],
  selector: 'ui-loading',
  styleUrl: './loading.scss',
  templateUrl: './loading.html',
})
export class Loading {
  protected readonly loadingService = inject(LoadingService);

  protected readonly isLoading = this.loadingService.isLoading;
}
