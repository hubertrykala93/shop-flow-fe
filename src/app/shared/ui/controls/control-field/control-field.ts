import { Component, input } from '@angular/core';
import { ValidationError } from '@angular/forms/signals';
import { FieldError } from '../field-error/field-error';

@Component({
  imports: [FieldError],
  selector: 'ui-control-field',
  styleUrl: './control-field.scss',
  templateUrl: './control-field.html',
})
export class ControlField {
  public readonly label = input<string>();
  public readonly for = input<string>();
  public readonly errorSpace = input<boolean>(true);
  public readonly required = input<boolean>();
  public readonly touched = input<boolean>(false);
  public readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
}
