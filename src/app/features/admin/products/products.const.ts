import { ProductStatus, StockLevel } from '../../../data-access/products/products.model';
import { BadgeVariant } from '../../../shared/ui/badge/badge.model';

export const STATUS_BADGE_VARIANTS: Record<ProductStatus, BadgeVariant> = {
  [ProductStatus.ACTIVE]: 'success',
  [ProductStatus.DRAFT]: 'neutral',
  [ProductStatus.ARCHIVED]: 'danger',
};

export const STOCK_LEVEL_BADGE_VARIANTS: Record<StockLevel, BadgeVariant> = {
  [StockLevel.OUT_OF_STOCK]: 'danger',
  [StockLevel.LOW]: 'warning',
  [StockLevel.IN_STOCK]: 'neutral',
};
