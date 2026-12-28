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

  public deleteProduct(productName: string, accept: () => void): void {
    this.confirmationService.confirm({
      header: 'Delete product?',
      message: `"${productName}" will be permanently deleted together with its variants and images. This action cannot be undone.`,
      acceptLabel: 'Delete',
      rejectLabel: 'Cancel',
      acceptButtonStyleClass: 'p-button-danger',
      rejectButtonStyleClass: 'secondary-button',
      defaultFocus: 'reject',
      accept,
    });
  }

  public archiveProduct(productName: string, accept: () => void): void {
    this.confirmationService.confirm({
      header: 'Archive product?',
      message: `"${productName}" will be hidden from the store and can no longer be purchased. You can restore it later by moving it back to draft.`,
      acceptLabel: 'Archive',
      rejectLabel: 'Cancel',
      acceptButtonStyleClass: 'p-button-danger',
      rejectButtonStyleClass: 'secondary-button',
      defaultFocus: 'reject',
      accept,
    });
  }
}
