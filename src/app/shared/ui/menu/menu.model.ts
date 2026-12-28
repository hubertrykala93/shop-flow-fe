import { BadgeVariant } from '../badge/badge.model';
import { PrimeIcon } from '../icon/icon.model';

export interface ActionMenuItem {
  label: string;
  command: () => void;
  icon?: PrimeIcon;
  disabled?: boolean;
  variant?: BadgeVariant;
}

export interface ActionMenuGroup {
  label?: string;
  items: ActionMenuItem[];
}
