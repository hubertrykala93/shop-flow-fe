import { Directive, input, output } from '@angular/core';
import { FormUiControl, ValidationError } from '@angular/forms/signals';

let nextId = 0;

@Directive()
export abstract class FormControlBaseDirective<T> implements FormUiControl<T> {
  public readonly label = input<string>();
  public readonly errorSpace = input<boolean>(true);

  public readonly disabled = input<boolean>(false);
  public readonly required = input<boolean>(false);
  public readonly touched = input<boolean>(false);
  public readonly invalid = input<boolean>(false);
  public readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);

  public readonly touch = output<void>();

  protected readonly id = `ui-field-${nextId++}`;
}
