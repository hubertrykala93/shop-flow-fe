import { ProductStatus, StockLevel, VatRate } from '../products/products.model';

export interface EnumOption<T> {
  value: T;
  label: string;
}

export interface Enums {
  productStatuses: EnumOption<ProductStatus>[];
  vatRates: EnumOption<VatRate>[];
  stockLevels: EnumOption<StockLevel>[];
}
