import { isAgeFilter, type AgeFilter } from "@/entities/activity";
import { isLanguage, type Language } from "@/shared/i18n";
import { storage } from "@/shared/storage/storage";
import { isThemeMode, type ThemeMode } from "@/shared/theme";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface SettingsStore {
  theme: ThemeMode;
  language: Language;
  ageFilter: AgeFilter;
  setThemeMode: (theme: ThemeMode) => void;
  setLanguage: (language: Language) => void;
  setAgeFilter: (ageFilter: AgeFilter) => void;
}

let restoreError: unknown;

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      theme: "light",
      language: "ru",
      ageFilter: "all",

      setThemeMode: (theme) => {
        set({ theme });
      },
      setLanguage: (language) => {
        set({ language });
      },
      setAgeFilter: (ageFilter) => {
        set({ ageFilter });
      },
    }),
    {
      name: "settings-store",
      storage: createJSONStorage(() => storage),
      skipHydration: true,
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        ageFilter: state.ageFilter,
      }),
      merge(saved, current) {
        if (!saved || typeof saved !== "object") return current;
        return {
          ...current,
          theme: "theme" in saved && isThemeMode(saved.theme) ? saved.theme : current.theme,
          language: "language" in saved && isLanguage(saved.language) ? saved.language : current.language,
          ageFilter:
            "ageFilter" in saved && isAgeFilter(saved.ageFilter)
              ? saved.ageFilter
              : current.ageFilter,
        };
      },
      onRehydrateStorage: () => (_state, error: unknown) => { restoreError = error; },
    },
  ),
);

export async function restoreSettings() {
  await useSettingsStore.persist.rehydrate();
  // Persist reports read and JSON errors through its callback, not the promise.
  if (!useSettingsStore.persist.hasHydrated()) {
    if (!(restoreError instanceof SyntaxError)) {
      throw restoreError ?? new Error("Could not read settings");
    }
    console.warn("Invalid settings JSON. Using the in-memory defaults.");
  }
  const { theme, language } = useSettingsStore.getState();
  return { theme, language };
}
