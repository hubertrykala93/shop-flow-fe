import { Component, input } from '@angular/core';

@Component({
  selector: 'ui-page-header',
  styleUrl: './page-header.scss',
  templateUrl: './page-header.html',
})
export class PageHeader {
  public readonly title = input.required<string>();
  public readonly subtitle = input<string>();
}
