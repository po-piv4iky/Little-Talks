import { Ionicons } from "@expo/vector-icons";
import { loadAsync } from "expo-font";
import { restoreSettings } from "@/entities/settings";
import { ensureLanguage } from "@/shared/i18n";

let startup: Promise<void> | undefined;

async function prepareApp() {
  const results = await Promise.allSettled([
    restoreSettings().then(({ language }) => ensureLanguage(language)),
    loadAsync(Ionicons.font),
  ]);
  for (const result of results) {
    if (result.status === "rejected") throw result.reason;
  }
}

export function bootstrapApp(): Promise<void> {
  startup ??= prepareApp().catch((error: unknown) => {
    startup = undefined;
    throw error;
  });
  return startup;
}
