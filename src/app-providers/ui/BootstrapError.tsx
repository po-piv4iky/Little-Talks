import { Pressable, StyleSheet, View } from "react-native";
import { useSettingsStore } from "@/entities/settings";
import type { Language } from "@/shared/i18n";
import { ThemeProvider, useAppTheme } from "@/shared/theme";
import { StyledText } from "@/shared/ui";

// This screen also handles failures of i18next and the icon font themselves.
const copy = {
  ru: { message: "Не удалось открыть приложение.", retry: "Попробовать снова" },
  en: { message: "The app could not start.", retry: "Try again" },
} satisfies Record<Language, { message: string; retry: string }>;

interface BootstrapErrorProps {
  onRetry: () => void;
}

function ErrorContent({ onRetry }: BootstrapErrorProps) {
  const language = useSettingsStore((state) => state.language);
  const { colors } = useAppTheme();
  const { message, retry } = copy[language];
  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <StyledText accessibilityRole="alert">{message}</StyledText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={retry}
        onPress={onRetry}
        style={[styles.retry, { backgroundColor: colors.surface }]}
      >
        <StyledText>{retry}</StyledText>
      </Pressable>
    </View>
  );
}

export function BootstrapError(props: BootstrapErrorProps) {
  const mode = useSettingsStore((state) => state.theme);
  return <ThemeProvider mode={mode}><ErrorContent {...props} /></ThemeProvider>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16, padding: 24 },
  retry: { minHeight: 44, justifyContent: "center", paddingHorizontal: 16, borderRadius: 12 },
});
