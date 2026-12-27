import { HttpParams } from '@angular/common/http';

export const generateHttpParams = <F extends object>(filters?: F): HttpParams => {
  let params = new HttpParams();

  if (!filters) {
    return params;
  }

  Object.entries(filters).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      return;
    }

    if (typeof value === 'string' && value.trim() === '') {
      return;
    }

    if (typeof value === 'boolean' && value === false) {
      return;
    }

    params = params.set(key, String(value));
  });

  return params;
};
