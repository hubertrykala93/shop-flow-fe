import { Component, input } from '@angular/core';
import { PrimeIcons } from 'primeng/api';

type PrimeIcon = (typeof PrimeIcons)[Exclude<keyof typeof PrimeIcons, 'prototype'>];

@Component({
  imports: [],
  selector: 'ui-icon',
  styleUrl: './icon.scss',
  templateUrl: './icon.html',
})
export class Icon {
  public readonly icon = input.required<PrimeIcon>();
}
