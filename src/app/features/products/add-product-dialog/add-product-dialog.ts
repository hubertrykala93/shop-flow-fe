import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required, schema } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonDirective } from 'primeng/button';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { RippleModule } from 'primeng/ripple';
import { firstValueFrom } from 'rxjs';
import { CategoryService } from '../../../data-access/category/category.service';
import { EnumsService } from '../../../data-access/enums/enums.service';
import {
  CreateProductRequest,
  Product,
  VatRate,
} from '../../../data-access/products/products.model';
import { ProductsService } from '../../../data-access/products/products.service';
import { Badge } from '../../../shared/ui/badge/badge';
import { Select } from '../../../shared/ui/controls/select/select';
import { SelectOption } from '../../../shared/ui/controls/select/select.model';
import { TextField } from '../../../shared/ui/controls/text-field/text-field';
import { Textarea } from '../../../shared/ui/controls/textarea/textarea';
import { DialogHeader } from '../../../shared/ui/dialog-header/dialog-header';
import { Icon } from '../../../shared/ui/icon/icon';
import { Message } from '../../../shared/ui/message/message';
import { pick } from '../../../shared/utils/helpers/pick';
import { EnumToLabelPipe } from '../../../shared/utils/pipes/enum-to-label-pipe';
import { ConfirmService } from '../../../shared/utils/services/confirm.service';
import { STATUS_BADGE_VARIANTS } from '../products.const';

interface AddProductFormModel {
  name: string;
  brand: string;
  categoryId: string;
  vatRate: VatRate | null;
  description: string;
}

const DEFAULT_FORM_MODEL: AddProductFormModel = {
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
  selector: 'app-add-product-dialog',
  styleUrl: './add-product-dialog.scss',
  templateUrl: './add-product-dialog.html',
})
export class AddProductDialog {
  private readonly productsService = inject(ProductsService);
  private readonly categoryService = inject(CategoryService);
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

  private readonly formModel = linkedSignal<Product | undefined, AddProductFormModel>({
    source: this.product,
    computation: (product) =>
      pick(product && { ...product, categoryId: product.category.id }, DEFAULT_FORM_MODEL),
  });

  private readonly schema = schema<AddProductFormModel>((path) => {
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

          const payload: CreateProductRequest = { vatRate, ...request };

          const data = await firstValueFrom(
            product
              ? this.productsService.updateProduct(product.id, payload)
              : this.productsService.createProduct(payload),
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
    this.categoryService.categories().flatMap((category) => [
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
