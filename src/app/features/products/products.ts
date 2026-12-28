import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { ButtonDirective } from 'primeng/button';
import { DialogService } from 'primeng/dynamicdialog';
import { RippleModule } from 'primeng/ripple';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { EMPTY, filter, Observable, switchMap, tap } from 'rxjs';
import { CategoryService } from '../../data-access/category/category.service';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../../data-access/common/page.const';
import { PageableData } from '../../data-access/common/page.model';
import { EnumsService } from '../../data-access/enums/enums.service';
import {
  AdminProductSummary,
  ProductFilter,
  ProductStatus,
  ProductStockVariant,
} from '../../data-access/products/products.model';
import { ProductsService } from '../../data-access/products/products.service';
import { AdminStatsService } from '../../data-access/statistics/admin-stats.service';
import { Badge } from '../../shared/ui/badge/badge';
import { Checkbox } from '../../shared/ui/controls/checkbox/checkbox';
import { Select } from '../../shared/ui/controls/select/select';
import { SelectOption } from '../../shared/ui/controls/select/select.model';
import { TextField } from '../../shared/ui/controls/text-field/text-field';
import { Icon } from '../../shared/ui/icon/icon';
import { Menu } from '../../shared/ui/menu/menu';
import { ActionMenuGroup } from '../../shared/ui/menu/menu.model';
import { PageHeader } from '../../shared/ui/page-header/page-header';
import { TableAction } from '../../shared/ui/table/table-action.model';
import { DEFAULT_DIALOG_CONFIG } from '../../shared/utils/constants/dialog.const';
import { EnumToLabelPipe } from '../../shared/utils/pipes/enum-to-label-pipe';
import { ToastService } from '../../shared/utils/services/toast.service';
import { Product } from './../../data-access/products/products.model';
import { BadgeVariant } from './../../shared/ui/badge/badge.model';
import { AddProductDialog } from './add-product-dialog/add-product-dialog';
import { ArchiveProductDialog } from './archive-product-dialog/archive-product-dialog';
import { DeleteProductDialog } from './delete-product-dialog/delete-product-dialog';
import { STATUS_BADGE_VARIANTS } from './products.const';

const PRODUCT_FILTER_DEFAULTS: ProductFilter = {
  search: '',
  status: null,
  categoryId: null,
  lowStock: false,
};

const STOCK_BADGE_VARIANTS: Record<ProductStockVariant, BadgeVariant> = {
  [ProductStockVariant.OUT_OF_STOCK]: 'danger',
  [ProductStockVariant.LOW]: 'warning',
  [ProductStockVariant.IN_STOCK]: 'neutral',
};

@Component({
  imports: [
    ButtonDirective,
    RippleModule,
    Icon,
    TextField,
    FormField,
    FormRoot,
    Select,
    Checkbox,
    TableModule,
    CurrencyPipe,
    Badge,
    EnumToLabelPipe,
    TooltipModule,
    Menu,
    RouterLink,
    PageHeader,
  ],
  providers: [DialogService],
  selector: 'app-products',
  styleUrl: './products.scss',
  templateUrl: './products.html',
})
export default class Products {
  protected readonly adminStatsService = inject(AdminStatsService);
  private readonly categoryService = inject(CategoryService);
  private readonly enumsService = inject(EnumsService);
  private readonly productsService = inject(ProductsService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  protected readonly productsResource = rxResource({
    params: () => ({ pageableData: this.pageableData(), filters: this.appliedFilters() }),
    stream: ({ params }) =>
      this.productsService.getProducts({
        ...params.pageableData,
        ...params.filters,
      }),
    defaultValue: DEFAULT_PAGE,
  });

  protected readonly page = computed(() => this.productsResource.value());

  protected readonly products = computed(() =>
    this.productsResource.value().content.map((product) => ({
      ...product,
      stockBadgeVariant: STOCK_BADGE_VARIANTS[product.stockVariant],
      statusBadgeVariant: STATUS_BADGE_VARIANTS[product.status],
      statusMenu: [
        {
          label: 'Change status',
          items: [
            {
              label: 'Publish',
              icon: 'pi pi-check-circle',
              variant: 'success',
              disabled: product.status === ProductStatus.ACTIVE,
              command: () => this.publishProduct(product),
            },
            {
              label: 'Move to draft',
              icon: 'pi pi-file-edit',
              disabled: product.status === ProductStatus.DRAFT,
              command: () => this.moveToDraft(product),
            },
            {
              label: 'Archive…',
              icon: 'pi pi-inbox',
              variant: 'danger',
              disabled: product.status === ProductStatus.ARCHIVED,
              command: () => this.archiveProduct(product),
            },
          ],
        },
      ] satisfies ActionMenuGroup[],
      actions: [
        {
          icon: 'pi pi-pencil',
          command: (row) => this.editProduct(row),
          tooltip: 'Edit',
        },
        {
          icon: 'pi pi-trash',
          command: (row) => this.deleteProduct(row),
          variant: 'danger',
          tooltip: 'Delete',
          disabled: product.status !== ProductStatus.DRAFT,
        },
      ] satisfies TableAction<AdminProductSummary>[],
    })),
  );

  protected readonly statistics = computed(() => this.adminStatsService.statistics());

  protected readonly selectedProducts = signal<AdminProductSummary[]>([]);

  protected readonly pageableData = signal<PageableData>({
    page: 0,
    size: DEFAULT_PAGE_SIZE,
  });

  private readonly appliedFilters = signal<ProductFilter>(PRODUCT_FILTER_DEFAULTS);

  protected readonly form = form(
    linkedSignal(() => this.appliedFilters()),
    {
      submission: {
        action: async () => this.filter(),
      },
    },
  );

  protected readonly hasActiveFilters = computed(() =>
    Object.values(this.appliedFilters()).some(Boolean),
  );

  protected readonly statuses = computed<SelectOption<ProductStatus>[]>(() =>
    this.enumsService.productStatuses().map((status) => ({
      value: status.value,
      label: status.label,
    })),
  );

  protected readonly categories = computed<SelectOption<string>[]>(() =>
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

  private filter(): void {
    this.appliedFilters.set(this.form().value());
    this.pageableData.update((pageable) => ({ ...pageable, page: 0 }));
  }

  protected clearFilter(): void {
    this.appliedFilters.set(PRODUCT_FILTER_DEFAULTS);
    this.pageableData.update((pageable) => ({ ...pageable, page: 0 }));
  }

  protected onLazyLoad(event: TableLazyLoadEvent): void {
    const size = event.rows ?? DEFAULT_PAGE_SIZE;
    const first = event.first ?? 0;

    this.pageableData.set({ page: first / size, size });
  }

  protected addProduct(): void {
    this.openDialog().subscribe();
  }

  protected editProduct(product: Product): void {
    this.openDialog(product).subscribe();
  }

  private openDialog(product?: Product): Observable<Product | null> {
    const dialogRef = this.dialogService.open(AddProductDialog, {
      ...DEFAULT_DIALOG_CONFIG,
      inputValues: { product },
      style: { width: '49.875rem' },
    });

    if (dialogRef === null) {
      return EMPTY;
    }

    return dialogRef.onClose.pipe(
      filter(Boolean),
      tap(() => this.reload()),
    );
  }

  private deleteProduct(product: Product): void {
    const dialogRef = this.dialogService.open(DeleteProductDialog, {
      ...DEFAULT_DIALOG_CONFIG,
      inputValues: { product },
    });

    if (dialogRef === null) {
      return;
    }

    dialogRef.onClose
      .pipe(
        filter(Boolean),
        switchMap(() => this.productsService.delete(product.id)),
        tap(() => {
          this.reload();
          this.toastService.notify(
            `Product ${product.name} has been successfully deleted.`,
            'success',
          );
        }),
      )
      .subscribe();
  }

  private publishProduct(product: Product): void {
    this.productsService
      .publish(product.id)
      .pipe(
        tap(() => {
          this.reload();
          this.toastService.notify(
            `Product ${product.name} has been published successfully.`,
            'success',
          );
        }),
      )
      .subscribe();
  }

  private moveToDraft(product: Product): void {
    this.productsService
      .draft(product.id)
      .pipe(
        tap(() => {
          this.reload();
          this.toastService.notify(
            `Product ${product.name} has been moved to draft successfully.`,
            'success',
          );
        }),
      )
      .subscribe();
  }

  private archiveProduct(product: Product): void {
    const dialogRef = this.dialogService.open(ArchiveProductDialog, {
      ...DEFAULT_DIALOG_CONFIG,
      inputValues: { product },
    });

    if (dialogRef === null) {
      return;
    }

    dialogRef.onClose
      .pipe(
        filter(Boolean),
        switchMap(() => this.productsService.archive(product.id).pipe()),
        tap(() => {
          this.reload();
          this.toastService.notify(
            `Product ${product.name} has been archived successfully.`,
            'success',
          );
        }),
      )
      .subscribe();
  }

  private reload(): void {
    this.productsResource.reload();
    this.adminStatsService.reloadStatistics();
  }
}
