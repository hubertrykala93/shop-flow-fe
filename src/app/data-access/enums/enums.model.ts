import { ProductStatus, ProductStockVariant, VatRate } from '../products/products.model';

export interface EnumOption<T> {
  value: T;
  label: string;
}

export interface EnumResponse {
  productStatuses: EnumOption<ProductStatus>[];
  vatRates: EnumOption<VatRate>[];
  productStockVariants: EnumOption<ProductStockVariant>[];
}
