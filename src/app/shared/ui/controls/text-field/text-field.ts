import { Component } from '@angular/core';
import { InputText } from 'primeng/inputtext';
import { ControlField } from '../control-field/control-field';
import { FormBaseDirective } from '../form-base.directive';

@Component({
  imports: [ControlField, InputText],
  selector: 'ui-text-field',
  styleUrl: './text-field.scss',
  templateUrl: './text-field.html',
})
export class TextField extends FormBaseDirective<string> {}
