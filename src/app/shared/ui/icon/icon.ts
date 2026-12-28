import { Component, input } from '@angular/core';
import { PrimeIcon } from './icon.model';

@Component({
  selector: 'ui-icon',
  styleUrl: './icon.scss',
  templateUrl: './icon.html',
})
export class Icon {
  public readonly icon = input.required<PrimeIcon>();
}
