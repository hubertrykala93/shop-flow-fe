import { Component, computed, input } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { RippleModule } from 'primeng/ripple';
import { Icon } from '../icon/icon';
import { PrimeIcon } from '../icon/icon.model';
import { ActionMenuGroup, ActionMenuItem } from './menu.model';

const toMenuItem = (item: ActionMenuItem): MenuItem => ({
  label: item.label,
  icon: item.icon,
  disabled: item.disabled,
  styleClass: item.variant ? `menu-item--${item.variant}` : undefined,
  command: () => item.command(),
});

@Component({
  imports: [MenuModule, ButtonDirective, RippleModule, Icon],
  selector: 'ui-menu',
  styleUrl: './menu.scss',
  templateUrl: './menu.html',
})
export class Menu {
  public readonly groups = input.required<ActionMenuGroup[]>();
  public readonly icon = input<PrimeIcon>('pi pi-ellipsis-v');
  public readonly ariaLabel = input<string>('More actions');

  protected readonly items = computed<MenuItem[]>(() =>
    this.groups().flatMap((group, index) => [
      ...(index > 0 ? [{ separator: true }] : []),
      ...(group.label
        ? [{ label: group.label, items: group.items.map(toMenuItem) }]
        : group.items.map(toMenuItem)),
    ]),
  );
}
