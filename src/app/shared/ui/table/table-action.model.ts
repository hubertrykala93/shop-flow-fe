import { BadgeVariant } from '../badge/badge.model';
import { PrimeIcon } from '../icon/icon.model';

export interface TableAction<T> {
  icon: PrimeIcon;
  command: (row: T) => void;
  variant?: BadgeVariant;
  tooltip: string;
  disabled?: boolean;
}
