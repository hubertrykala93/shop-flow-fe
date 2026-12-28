import { inject, Injectable } from '@angular/core';
import { ConfirmationService } from 'primeng/api';

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly confirmationService = inject(ConfirmationService);

  public discardChanges(accept: () => void): void {
    this.confirmationService.confirm({
      header: 'Discard changes?',
      message: 'You have unsaved changes. They will be lost if you close this window.',
      acceptLabel: 'Discard',
      rejectLabel: 'Keep editing',
      acceptButtonStyleClass: 'primary-button',
      rejectButtonStyleClass: 'secondary-button',
      defaultFocus: 'reject',
      accept,
    });
  }
}
