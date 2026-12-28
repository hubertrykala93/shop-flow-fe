import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly pendingRequests = signal(0);

  public readonly isLoading = computed(() => this.pendingRequests() > 0);

  public start(): void {
    this.pendingRequests.update((pending) => pending + 1);
  }

  public stop(): void {
    this.pendingRequests.update((pending) => pending - 1);
  }
}
