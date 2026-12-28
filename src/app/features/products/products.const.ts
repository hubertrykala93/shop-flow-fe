import { ProductStatus } from '../../data-access/products/products.model';
import { BadgeVariant } from '../../shared/ui/badge/badge.model';

export const STATUS_BADGE_VARIANTS: Record<ProductStatus, BadgeVariant> = {
  [ProductStatus.ACTIVE]: 'success',
  [ProductStatus.DRAFT]: 'neutral',
  [ProductStatus.ARCHIVED]: 'danger',
};
