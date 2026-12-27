import { Component, input } from '@angular/core';
import { TextareaModule } from 'primeng/textarea';
import { ControlField } from '../control-field/control-field';
import { FormBaseDirective } from '../form-base.directive';

@Component({
  imports: [TextareaModule, ControlField],
  selector: 'ui-textarea',
  styleUrl: './textarea.scss',
  templateUrl: './textarea.html',
})
export class Textarea extends FormBaseDirective<string> {
  public readonly rows = input<number>(4);
}
