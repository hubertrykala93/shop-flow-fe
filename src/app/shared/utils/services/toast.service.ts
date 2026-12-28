import { inject, Injectable } from '@angular/core';
import { MessageService, ToastMessageOptions } from 'primeng/api';

type ToastSeverity = 'success' | 'info' | 'warn' | 'error';

const TOAST_SUMMARIES: Record<ToastSeverity, string> = {
  success: 'Success',
  warn: 'Warning',
  info: 'Info',
  error: 'Error',
};

interface MessageOptions {
  summary: ToastMessageOptions['summary'];
  detail: ToastMessageOptions['detail'];
  severity: ToastSeverity;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly messageService = inject(MessageService);

  private publish(options: MessageOptions): void {
    this.messageService.add({ ...options, life: 5000 });
  }

  public notify(
    detail: MessageOptions['detail'],
    severity: ToastSeverity = 'error',
    summary?: string,
  ): void {
    this.publish({
      detail,
      severity,
      summary: summary ?? TOAST_SUMMARIES[severity],
    });
  }
}
