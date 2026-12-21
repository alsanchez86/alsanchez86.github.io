// src/types/global.d.ts

type ValuesFromConst<T> = T[keyof T];
type AssertTrue<T extends true> = T;
type OverlappingKeys<T extends Record<string, Record<string, string>>> = {
  [K1 in keyof T]: {
    [K2 in Exclude<keyof T, K1>]: keyof T[K1] & keyof T[K2];
  }[Exclude<keyof T, K1>];
}[keyof T];
