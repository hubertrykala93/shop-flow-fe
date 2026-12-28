import { Component, input } from '@angular/core';
import { MessageModule } from 'primeng/message';
import { MessageSeverity } from 'primeng/types/message';
import { PrimeIcon } from '../icon/icon.model';

@Component({
  imports: [MessageModule],
  selector: 'ui-message',
  styleUrl: './message.scss',
  templateUrl: './message.html',
})
export class Message {
  public readonly severity = input.required<MessageSeverity>();
  public readonly icon = input<PrimeIcon>();
}
