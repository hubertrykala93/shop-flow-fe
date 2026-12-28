import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required, schema } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonDirective } from 'primeng/button';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { RippleModule } from 'primeng/ripple';
import { firstValueFrom } from 'rxjs';
import { AdminCategoriesService } from '../../../../data-access/categories/admin-categories.service';
import { EnumsService } from '../../../../data-access/enums/enums.service';
import { Product, ProductRequest, VatRate } from '../../../../data-access/products/products.model';
import { AdminProductsService } from '../../../../data-access/products/admin-products.service';
import { Badge } from '../../../../shared/ui/badge/badge';
import { Select } from '../../../../shared/ui/controls/select/select';
import { SelectOption } from '../../../../shared/ui/controls/select/select.model';
import { TextField } from '../../../../shared/ui/controls/text-field/text-field';
import { Textarea } from '../../../../shared/ui/controls/textarea/textarea';
import { DialogHeader } from '../../../../shared/ui/dialog-header/dialog-header';
import { Icon } from '../../../../shared/ui/icon/icon';
import { Message } from '../../../../shared/ui/message/message';
import { pick } from '../../../../shared/utils/helpers/pick';
import { EnumToLabelPipe } from '../../../../shared/utils/pipes/enum-to-label-pipe';
import { ConfirmService } from '../../../../shared/utils/services/confirm.service';
import { STATUS_BADGE_VARIANTS } from '../products.const';

interface ProductFormModel {
  name: string;
  brand: string;
  categoryId: string;
  vatRate: VatRate | null;
  description: string;
}

const DEFAULT_FORM_MODEL: ProductFormModel = {
  name: '',
  brand: '',
  categoryId: '',
  vatRate: null,
  description: '',
};

@Component({
  imports: [
    DialogHeader,
    FormRoot,
    FormField,
    TextField,
    Select,
    Textarea,
    ButtonDirective,
    RippleModule,
    Message,
    RouterLink,
    Icon,
    Badge,
    EnumToLabelPipe,
  ],
  selector: 'app-product-form-dialog',
  styleUrl: './product-form-dialog.scss',
  templateUrl: './product-form-dialog.html',
})
export class ProductFormDialog {
  private readonly adminProductsService = inject(AdminProductsService);
  private readonly adminCategoriesService = inject(AdminCategoriesService);
  private readonly enumsService = inject(EnumsService);
  private readonly confirmService = inject(ConfirmService);
  private readonly dialogRef = inject(DynamicDialogRef);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  public readonly product = input<Product>();

  protected readonly statusBadgeVariants = STATUS_BADGE_VARIANTS;

  protected readonly subtitle = computed(() => {
    const product = this.product();
    return product ? product.name : 'The product will be created as a draft.';
  });

  private readonly formModel = linkedSignal<Product | undefined, ProductFormModel>({
    source: this.product,
    computation: (product) =>
      pick(product && { ...product, categoryId: product.category.id }, DEFAULT_FORM_MODEL),
  });

  private readonly schema = schema<ProductFormModel>((path) => {
    required(path.name);
    required(path.brand);
    required(path.categoryId);
    required(path.vatRate);

    maxLength(path.name, 255);
    maxLength(path.brand, 255);
    maxLength(path.description, 5000);
  });

  protected readonly form = form(this.formModel, this.schema, {
    submission: {
      action: async (field) => {
        const { vatRate, ...request } = field().value();

        if (vatRate === null) {
          return;
        }

        try {
          const product = this.product();

          const payload: ProductRequest = { vatRate, ...request };

          const data = await firstValueFrom(
            product
              ? this.adminProductsService.update(product.id, payload)
              : this.adminProductsService.create(payload),
          );

          this.closeDialog(data);

          this.router.navigate([data.id], {
            relativeTo: this.activatedRoute,
          });
        } catch {}
      },
    },
  });

  protected readonly categoriesOptions = computed<SelectOption<string>[]>(() =>
    this.adminCategoriesService.categories().flatMap((category) => [
      {
        label: category.name,
        value: category.id,
      },
      ...category.children.map((childCategory) => ({
        label: childCategory.name,
        value: childCategory.id,
      })),
    ]),
  );

  protected readonly vatRateOptions = computed<SelectOption<VatRate>[]>(() =>
    this.enumsService.vatRates().map((vatRate) => ({
      value: vatRate.value,
      label: vatRate.label,
    })),
  );

  protected close(): void {
    if (!this.form().dirty()) {
      this.closeDialog();

      return;
    }

    this.confirmService.discardChanges(() => this.closeDialog());
  }

  protected closeDialog(data?: Product): void {
    this.dialogRef.close(data ?? null);
  }
}
