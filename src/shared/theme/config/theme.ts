import { COLORS } from "./colors";

export const THEMES = {
  dark: {
    colors: COLORS.dark,
  },
  light: {
    colors: COLORS.light,
  },
  ocean: {
    colors: COLORS.ocean,
  },
} as const;

export function isThemeMode(value: unknown): value is keyof typeof THEMES {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(THEMES, value);
}
