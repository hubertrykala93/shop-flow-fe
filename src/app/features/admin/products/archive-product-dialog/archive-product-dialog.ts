import { Component, inject, input } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { RippleModule } from 'primeng/ripple';
import { Product } from '../../../../data-access/products/products.model';
import { DialogHeader } from '../../../../shared/ui/dialog-header/dialog-header';

@Component({
  imports: [DialogHeader, ButtonDirective, RippleModule],
  selector: 'app-archive-product-dialog',
  styleUrl: './archive-product-dialog.scss',
  templateUrl: './archive-product-dialog.html',
})
export class ArchiveProductDialog {
  protected readonly dialogRef = inject(DynamicDialogRef);

  public readonly product = input.required<Product>();
}
