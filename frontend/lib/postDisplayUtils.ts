/**
 * Shared helpers for displaying post fields (language icon, country code, row/label/value classes).
 * Used by PostCard and EmployerPostView.
 */

import { COUNTRIES, LANGUAGES_WITH_ICONS } from "./jobOptions";

export function getLanguageIconUrl(languageName: string): string | null {
  const found = LANGUAGES_WITH_ICONS.find(
    (l) => l.name.toLowerCase() === languageName.toLowerCase(),
  );
  return found?.icon ?? null;
}

export function getCountryCode(locationName: string): string | null {
  const found = COUNTRIES.find(
    (c) => c.name.toLowerCase() === locationName.toLowerCase(),
  );
  return found?.code ?? null;
}

export const postRowClass = "flex gap-2 text-sm";
export const postLabelClass = "shrink-0 font-medium text-foreground/70 min-w-[5.5rem]";
export const postValueClass = "text-foreground";
