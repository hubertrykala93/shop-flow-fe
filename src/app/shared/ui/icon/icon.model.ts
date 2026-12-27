import { PrimeIcons } from 'primeng/api';

export type PrimeIcon = (typeof PrimeIcons)[Exclude<keyof typeof PrimeIcons, 'prototype'>];
