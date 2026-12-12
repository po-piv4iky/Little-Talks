import { Stack } from "expo-router/js-stack";
import { Easing } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { useAppTheme } from "@/shared/theme";

const fade = {
  animation: "timing" as const,
  config: { duration: 260, easing: Easing.inOut(Easing.ease) },
};

export function RootNavigator() {
  const { colors } = useAppTheme();
  const reducedMotion = useReducedMotion();

  return (
    <Stack screenOptions={{
      headerShown: false,
      animation: reducedMotion ? "none" : "fade",
      animationTypeForReplace: "pop",
      transitionSpec: { open: fade, close: fade },
      cardStyle: { height: "100%", backgroundColor: colors.background },
    }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
