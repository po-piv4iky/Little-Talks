import { Language } from "../types/language.types";

export const localeMap: Record<Language, string> = {
  ru: "ru-RU",
  en: "en-US",
};

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(localeMap, value);
}
