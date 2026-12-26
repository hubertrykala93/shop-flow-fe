import { Component, input } from '@angular/core';
import { PrimeIcons } from 'primeng/api';

@Component({
  imports: [],
  selector: 'ui-icon',
  styleUrl: './icon.scss',
  templateUrl: './icon.html',
})
export class Icon {
  public readonly icon = input.required<PrimeIcons>();
}
