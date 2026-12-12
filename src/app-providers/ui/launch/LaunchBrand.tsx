import { Image, StyleSheet, Text, View } from "react-native";
import { COLORS, TYPOGRAPHY } from "@/shared/theme";

const mark = require("@/assets/brand/little-talks-mark.png");

export type MarkResult = "loaded" | "failed";

export function LaunchBrand({ onMarkResult }: { onMarkResult: (result: MarkResult) => void }) {
  return (
    <View accessible accessibilityLabel="Little Talks" style={styles.brand}>
      <Image
        accessible={false}
        source={mark}
        defaultSource={mark}
        resizeMode="contain"
        style={styles.mark}
        fadeDuration={0}
        onLoad={() => onMarkResult("loaded")}
        onError={() => onMarkResult("failed")}
      />
      <Text style={styles.name}>Little Talks</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: { alignItems: "center", gap: 10 },
  mark: { width: 104, height: 104 },
  name: { ...TYPOGRAPHY.DISPLAY_XL, color: COLORS.light.textPrimary, letterSpacing: -1.6 },
});
