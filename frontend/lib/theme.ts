/**
 * Project color palette. Use these values in Tailwind (via globals.css theme)
 * or in JS/TS (e.g. MUI sx props). Tailwind classes: text-foreground, bg-background, etc.
 */
export const theme = {
  background: "#f8f8fe",
  foreground: "#666f81",
  border: "#e8e8f0",
  primary: "#666f81",
  primaryHover: "#555a6b",
  accent: "#3b82f6", // blue-500
  error: "#ef4444", // red-500
  surface: "#fdfdfd",
} as const;

export type ThemeColors = typeof theme;
