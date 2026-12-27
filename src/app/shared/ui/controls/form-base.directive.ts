import { Directive, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { FormControlBaseDirective } from './form-control-base.directive';

@Directive()
export class FormBaseDirective<T>
  extends FormControlBaseDirective<T>
  implements FormValueControl<T>
{
  public readonly value = model.required<T>();

  public readonly placeholder = input<string>();
}
