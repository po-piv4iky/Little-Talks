import { useEffect } from "react";
import { useSettingsStore } from "@/entities/settings";
import { ensureLanguage } from "@/shared/i18n";

export function LanguageSync() {
  const language = useSettingsStore((state) => state.language);
  useEffect(() => {
    void ensureLanguage(language).catch((error: unknown) => {
      console.error("Language synchronization failed", error);
    });
  }, [language]);

  return null;
}
