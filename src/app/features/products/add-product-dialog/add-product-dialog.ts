import { Component, computed, inject, model, output, signal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required, schema } from '@angular/forms/signals';
import { ButtonDirective } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { RippleModule } from 'primeng/ripple';
import { firstValueFrom } from 'rxjs';
import { CategoryService } from '../../../data-access/category/category.service';
import { EnumsService } from '../../../data-access/enums/enums.service';
import { VatRate } from '../../../data-access/products/products.model';
import { ProductsService } from '../../../data-access/products/products.service';
import { Select } from '../../../shared/ui/controls/select/select';
import { SelectOption } from '../../../shared/ui/controls/select/select.model';
import { TextField } from '../../../shared/ui/controls/text-field/text-field';
import { Textarea } from '../../../shared/ui/controls/textarea/textarea';
import { DialogHeader } from '../../../shared/ui/dialog-header/dialog-header';
import { ConfirmService } from '../../../shared/utils/services/confirm.service';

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
    Dialog,
    DialogHeader,
    FormRoot,
    FormField,
    TextField,
    Select,
    Textarea,
    ButtonDirective,
    RippleModule,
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

  public readonly visible = model<boolean>(false);

  private readonly formModel = signal<AddProductFormModel>(DEFAULT_FORM_MODEL);

  protected readonly created = output<void>();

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
          await firstValueFrom(this.productsService.createProduct({ vatRate, ...request }));

          this.visible.set(false);

          this.form().reset(DEFAULT_FORM_MODEL);

          this.created.emit();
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

  protected closeDialog(): void {
    this.visible.set(false);
    this.form().reset(DEFAULT_FORM_MODEL);
  }
}
