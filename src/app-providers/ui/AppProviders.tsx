import { useSettingsStore } from "@/entities/settings";
import { ThemeProvider } from "@/shared/theme";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { PropsWithChildren } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { LanguageSync } from "./LanguageSync";

export function AppProviders({ children, onLayout }: PropsWithChildren<{ onLayout: () => void }>) {
  const mode = useSettingsStore((state) => state.theme);

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }} onLayout={onLayout}>
        <ThemeProvider mode={mode}>
          <LanguageSync />
          <BottomSheetModalProvider>{children}</BottomSheetModalProvider>
        </ThemeProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
