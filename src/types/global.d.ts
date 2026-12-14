// src/types/global.d.ts
/// <reference types="astro/client" />

type ValuesFromConst<T> = T[keyof T];

type AssertTrue<T extends true> = T;

type OverlappingKeys<T extends Record<string, Record<string, string>>> = {
  [K1 in keyof T]: {
    [K2 in Exclude<keyof T, K1>]: keyof T[K1] & keyof T[K2];
  }[Exclude<keyof T, K1>];
}[keyof T];

declare namespace App {
  interface Locals {
    locale: import('@/constants/i18n').Locale;
    t: ReturnType<typeof import('@utils/i18n').useTranslations>;
  }
}
