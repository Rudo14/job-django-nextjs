/**
 * Shared job field options. Use in employer pages, post form, and filters.
 * Languages with icons come from languages.json; countries from countries.json.
 */

import languagesData from "./languages.json";
import countriesData from "./countries.json";

export type LanguageWithIcon = { name: string; icon: string };

export const LANGUAGES_WITH_ICONS: LanguageWithIcon[] =
  languagesData.languages;

export const LANGUAGES = LANGUAGES_WITH_ICONS.map((l) => l.name);

export type Country = { name: string; code: string };

export const COUNTRIES: Country[] = countriesData.countries;

/** @deprecated Use COUNTRIES for location select with flags. */
export const LOCATIONS = COUNTRIES.map((c) => c.name);

export const WORK_TYPES = [
  "Full-time",
  "Part-time",
  "Hybrid",
  "Remote",
  "Contract",
] as const;

export type Language = (typeof LANGUAGES)[number];
export type Location = string;
export type WorkType = (typeof WORK_TYPES)[number];
