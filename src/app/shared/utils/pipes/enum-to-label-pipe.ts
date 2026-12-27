import { Pipe, PipeTransform } from '@angular/core';
import { enumToLabel } from '../helpers/enum-to-label';

@Pipe({
  name: 'enumToLabel',
})
export class EnumToLabelPipe implements PipeTransform {
  public transform(value: string): string {
    return enumToLabel(value);
  }
}
