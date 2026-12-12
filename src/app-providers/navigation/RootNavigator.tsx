import { Stack } from "expo-router";
import { useReducedMotion } from "react-native-reanimated";
import { useAppTheme } from "@/shared/theme";

export function RootNavigator() {
  const { colors } = useAppTheme();
  const reducedMotion = useReducedMotion();

  return (
    <Stack screenOptions={{
      headerShown: false,
      animation: reducedMotion ? "none" : "fade",
      animationDuration: 260,
      animationTypeForReplace: "pop",
      contentStyle: { backgroundColor: colors.background },
    }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
