import { Component } from '@angular/core';
import { PrimeIcons } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { Ripple } from 'primeng/ripple';
import { Badge } from '../badge/badge';
import { Icon } from '../icon/icon';

@Component({
  imports: [Icon, Ripple, ButtonDirective, Badge],
  selector: 'ui-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  protected readonly PrimeIcons = PrimeIcons;
}
