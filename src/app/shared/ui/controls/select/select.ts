import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Select as PrimeNgSelect } from 'primeng/select';
import { ControlField } from '../control-field/control-field';
import { FormBaseDirective } from '../form-base.directive';
import { SelectOption } from './select.model';

@Component({
  imports: [PrimeNgSelect, ControlField, FormsModule],
  selector: 'ui-select',
  styleUrl: './select.scss',
  templateUrl: './select.html',
})
export class Select<T> extends FormBaseDirective<T> {
  public readonly options = input.required<SelectOption<T>[]>();
}
