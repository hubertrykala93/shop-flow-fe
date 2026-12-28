import { Component, input, output } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { BadgeVariant } from '../badge/badge.model';
import { Icon } from '../icon/icon';
import { PrimeIcon } from '../icon/icon.model';

@Component({
  imports: [Icon, ButtonDirective, RippleModule],
  selector: 'ui-dialog-header',
  styleUrl: './dialog-header.scss',
  templateUrl: './dialog-header.html',
})
export class DialogHeader {
  public readonly title = input.required<string>();
  public readonly icon = input.required<PrimeIcon>();
  public readonly subtitle = input<string>();
  public readonly variant = input<BadgeVariant>('info');

  public readonly closeRequested = output<void>();
}
