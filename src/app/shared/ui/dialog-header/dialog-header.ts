import { Component, input, output } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { Icon } from '../icon/icon';

@Component({
  imports: [Icon, ButtonDirective, RippleModule],
  selector: 'ui-dialog-header',
  styleUrl: './dialog-header.scss',
  templateUrl: './dialog-header.html',
})
export class DialogHeader {
  public readonly title = input.required<string>();
  public readonly subtitle = input<string>();

  public readonly closed = output<void>();
}
