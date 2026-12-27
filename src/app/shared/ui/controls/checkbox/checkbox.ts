import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { CheckboxBaseDirective } from '../checkbox-base.directive';
import { ControlField } from '../control-field/control-field';

@Component({
  imports: [CheckboxModule, FormsModule, ControlField],
  selector: 'ui-checkbox',
  styleUrl: './checkbox.scss',
  templateUrl: './checkbox.html',
})
export class Checkbox extends CheckboxBaseDirective {
  public readonly description = input<string>();
}
