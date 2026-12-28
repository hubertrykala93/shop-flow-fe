export const pick = <T extends object>(source: Partial<T> | null | undefined, defaults: T): T =>
  Object.fromEntries(
    Object.entries(defaults).map(([key, fallback]) => [key, source?.[key as keyof T] ?? fallback]),
  ) as T;
