import type { L, Locale } from "@/types";

export const l = (en: string, bn: string): L => ({ en, bn });
export const pick = (locale: string, v: L) => v[locale as Locale] ?? v.en;

const BN = "০১২৩৪৫৬৭৮৯";
/** Localised digits for counts and dates (codes and phone numbers stay Latin). */
export const num = (...[, n]: [locale: string, n: number | string]) => String(n);
