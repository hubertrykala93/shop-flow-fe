import { Component, computed, input } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { BadgeVariant } from './badge.model';

@Component({
  imports: [BadgeModule, OverlayBadgeModule],
  selector: 'ui-badge',
  styleUrl: './badge.scss',
  templateUrl: './badge.html',
})
export class Badge {
  public readonly value = input.required<string>();
  public readonly variant = input<BadgeVariant>('neutral');

  protected readonly cssClass = computed(() => `badge--${this.variant()}`);
}
