import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ApiError } from '../../../data-access/common/api-error.model';
import { ToastService } from '../services/toast.service';

const isApiError = (value: unknown): value is ApiError =>
  typeof value === 'object' && value !== null && 'code' in value && 'detail' in value;

const ERROR_MESSAGES = {
  connection: 'Unable to reach the server. Check your connection and try again.',
  unknown: 'Something went wrong. Please try again.',
};

export const httpErrorInterceptor: HttpInterceptorFn = (request, next) => {
  const toastService = inject(ToastService);

  return next(request).pipe(
    catchError((response: HttpErrorResponse) => {
      if (response.status === 0) {
        toastService.notify(ERROR_MESSAGES.connection);
      } else if (!isApiError(response.error)) {
        toastService.notify(ERROR_MESSAGES.unknown);
      } else if (response.error.errors) {
        Object.values(response.error.errors).forEach((error) => toastService.notify(`${error}.`));
      } else {
        toastService.notify(response.error.detail);
      }

      return throwError(() => response);
    }),
  );
};
