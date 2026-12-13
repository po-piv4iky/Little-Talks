import type { ComponentProps } from "react";
import { Pressable, StyleSheet } from "react-native";
import { useAppTheme } from "@/shared/theme";
import { StyledIcon } from "../styled-icon/StyledIcon";

interface IconButtonProps {
  icon: ComponentProps<typeof StyledIcon>["name"];
  accessibilityLabel: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "plain" | "filled";
}

export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  disabled = false,
  variant = "plain",
}: IconButtonProps) {
  const { colors } = useAppTheme();
  const filled = variant === "filled";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && (filled ? styles.filledPressed : styles.pressed),
      ]}
    >
      <StyledIcon
        name={icon}
        circle={filled}
        circleColor={filled ? colors.primary : undefined}
        color={filled ? colors.onPrimary : disabled ? colors.textMuted : colors.primary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  pressed: { opacity: 0.7 },
  filledPressed: { transform: [{ scale: 0.94 }] },
});
