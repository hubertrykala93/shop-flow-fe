import { Category } from '../category/category.model';
import { Auditable } from '../common/auditable.model';
import { PageableData } from '../common/page.model';

export interface Product extends Auditable {
  name: string;
  brand: string;
  slug: string;
  description: string;
  vatRate: VatRate;
  status: ProductStatus;
  category: Category;
  averageRating: number;
  images: ProductImage[];
  variants: ProductVariant[];
}

interface ProductImage {
  id: string;
  alt: string;
  url: string;
}

interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  compareAtPrice: number;
  available: boolean;
}

export interface AdminProductSummary extends Product {
  minPrice: number;
  maxPrice: number;
  stock: number;
  variantsCount: number;
  imageUrl: string;
  stockVariant: ProductStockVariant;
}

export enum ProductStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export enum VatRate {
  VAT_23 = 'VAT_23',
  VAT_8 = 'VAT_8',
  VAT_5 = 'VAT_5',
  VAT_0 = 'VAT_0',
  ZW = 'ZW',
}

export enum ProductStockVariant {
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  LOW = 'LOW',
  IN_STOCK = 'IN_STOCK',
}

export interface ProductFilter {
  search: string;
  status: ProductStatus | null;
  categoryId: string | null;
  lowStock: boolean;
}

export interface ProductQuery extends ProductFilter, PageableData {}

export interface CreateProductRequest {
  name: string;
  description: string;
  brand: string;
  categoryId: string;
  vatRate: VatRate;
}
