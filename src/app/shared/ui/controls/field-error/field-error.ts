import { Component, computed, input } from '@angular/core';
import {
  MaxLengthValidationError,
  MinLengthValidationError,
  ValidationError,
} from '@angular/forms/signals';

const FALLBACK_MESSAGE = 'This value is invalid.';

const ERROR_MESSAGES: Record<string, (error: ValidationError) => string> = {
  required: () => 'This field is required.',
  minLength: (error: ValidationError) =>
    `Field must be at least ${(error as MinLengthValidationError).minLength} characters long.`,
  maxLength: (error: ValidationError) =>
    `Field must be no more than ${(error as MaxLengthValidationError).maxLength} characters long.`,
};

@Component({
  selector: 'ui-field-error',
  styleUrl: './field-error.scss',
  templateUrl: './field-error.html',
})
export class FieldError {
  public readonly error = input.required<ValidationError.WithOptionalFieldTree>();

  protected readonly message = computed(() => {
    const error = this.error();
    const message = error.message;
    const kind = error.kind;

    return message ?? ERROR_MESSAGES[kind]?.(error) ?? FALLBACK_MESSAGE;
  });
}
