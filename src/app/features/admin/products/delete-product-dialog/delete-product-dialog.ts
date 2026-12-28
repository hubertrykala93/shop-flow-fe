import { Component, inject, input } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { RippleModule } from 'primeng/ripple';
import { Product } from '../../../../data-access/products/products.model';
import { DialogHeader } from '../../../../shared/ui/dialog-header/dialog-header';

@Component({
  imports: [DialogHeader, ButtonDirective, RippleModule],
  selector: 'app-delete-product-dialog',
  styleUrl: './delete-product-dialog.scss',
  templateUrl: './delete-product-dialog.html',
})
export class DeleteProductDialog {
  protected readonly dialogRef = inject(DynamicDialogRef);

  public readonly product = input.required<Product>();
}
