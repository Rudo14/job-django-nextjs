const BASE_CLASS = "rounded-md border px-2.5 py-1 text-sm font-medium";

/** Matcher key (lowercase substring) -> Tailwind classes for border, bg, text */
export const STATUS_STYLES: Record<string, string> = {
  full: "border-emerald-300 bg-emerald-50 text-emerald-700",
  part: "border-blue-300 bg-blue-50 text-blue-700",
  hybrid: "border-amber-300 bg-amber-50 text-amber-700",
  remote: "border-violet-300 bg-violet-50 text-violet-700",
  contract: "border-slate-300 bg-slate-100 text-slate-700",
};

const DEFAULT_CLASS = "border-border bg-background text-foreground/80";

export function getWorkTypeStatusClass(workType: string): string {
  const lower = workType.toLowerCase();
  for (const [key, classes] of Object.entries(STATUS_STYLES)) {
    if (lower.includes(key)) return `${BASE_CLASS} ${classes}`;
  }
  return `${BASE_CLASS} ${DEFAULT_CLASS}`;
}
