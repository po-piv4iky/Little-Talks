import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from "expo-glass-effect";
import { StyleSheet, View } from "react-native";
import { useAppTheme } from "@/shared/theme";

export function TabBarGlass({ borderRadius }: { borderRadius: number }) {
  const { colors } = useAppTheme();

  if (isGlassEffectAPIAvailable() && isLiquidGlassAvailable()) {
    return (
      <GlassView
        pointerEvents="none"
        glassEffectStyle="regular"
        tintColor={colors.bottomPanelBg}
        style={[StyleSheet.absoluteFill, { borderRadius }]}
      />
    );
  }

  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { borderRadius, backgroundColor: colors.bottomPanelBg }]}
    />
  );
}
