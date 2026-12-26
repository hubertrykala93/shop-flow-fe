import { Component } from '@angular/core';
import { PrimeIcons } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { Icon } from '../../shared/ui/icon/icon';

@Component({
  imports: [ButtonDirective, RippleModule, Icon],
  selector: 'app-products',
  styleUrl: './products.scss',
  templateUrl: './products.html',
})
export default class Products {
  protected readonly PrimeIcons = PrimeIcons;
}
