import { useAppTheme } from "@/shared/theme";

export function TabBarGlass({ borderRadius }: { borderRadius: number }) {
  const { colors } = useAppTheme();
  const blur = "blur(18px) saturate(135%)";

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        borderRadius,
        backgroundColor: colors.bottomPanelBg,
        backdropFilter: blur,
        WebkitBackdropFilter: blur,
      }}
    />
  );
}
