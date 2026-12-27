import { Directive, model } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';
import { FormControlBaseDirective } from './form-control-base.directive';

@Directive()
export class CheckboxBaseDirective
  extends FormControlBaseDirective<boolean>
  implements FormCheckboxControl
{
  public readonly checked = model.required<boolean>();
}
