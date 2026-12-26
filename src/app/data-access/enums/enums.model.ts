export interface EnumOption<T> {
  value: T;
  label: string;
}

export interface EnumResponse {
  productStatuses: EnumOption<ProductStatus>[];
  vatRates: EnumOption<VatRate>[];
}

enum VatRate {
  VAT_23 = 'VAT_23',
  VAT_8 = 'VAT_8',
  VAT_5 = 'VAT_5',
  VAT_0 = 'VAT_0',
  ZW = 'ZW',
}

enum ProductStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
}
