import type { ComponentProps } from "react";
import { Pressable, StyleSheet } from "react-native";
import { useAppTheme } from "@/shared/theme";
import { StyledIcon } from "../styled-icon/StyledIcon";

interface IconButtonProps {
  icon: ComponentProps<typeof StyledIcon>["name"];
  accessibilityLabel: string;
  onPress: () => void;
  disabled?: boolean;
}

export function IconButton({ icon, accessibilityLabel, onPress, disabled = false }: IconButtonProps) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <StyledIcon name={icon} color={disabled ? colors.textMuted : colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  pressed: { opacity: 0.7 },
});
