import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import type { Language } from "../types/language.types";

import enActivities from "../locales/en/activities.json";
import enCommon from "../locales/en/common.json";
import enNavigation from "../locales/en/navigation.json";
import enSettings from "../locales/en/settings.json";

import ruActivities from "../locales/ru/activities.json";
import ruCommon from "../locales/ru/common.json";
import ruNavigation from "../locales/ru/navigation.json";
import ruSettings from "../locales/ru/settings.json";

const resources = {
  en: {
    common: enCommon,
    navigation: enNavigation,
    settings: enSettings,
    activities: enActivities,
  },
  ru: {
    common: ruCommon,
    navigation: ruNavigation,
    settings: ruSettings,
    activities: ruActivities,
  },
};

let queue = Promise.resolve();
let initialized = false;

async function applyLanguage(language: Language) {
  if (initialized && i18n.resolvedLanguage === language) return;

  await new Promise<void>((resolve, reject) => {
    const done = (error: unknown) => error ? reject(error) : resolve();
    const operation = initialized
      ? i18n.changeLanguage(language, done)
      : i18n.use(initReactI18next).init({
          resources,
          lng: language,
          fallbackLng: "ru",
          supportedLngs: Object.keys(resources),
          defaultNS: "common",
          ns: Object.keys(resources.ru),
          interpolation: { escapeValue: false },
        }, done);
    void operation.catch(reject);
  });
  initialized = true;
}

export function ensureLanguage(language: Language): Promise<void> {
  const result = queue.then(() => applyLanguage(language));
  // A failed operation must not block later language selections or a retry.
  queue = result.catch(() => {});
  return result;
}

export default i18n;
