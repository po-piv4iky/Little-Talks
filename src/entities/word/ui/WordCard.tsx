import { Card, StyledIcon, StyledText } from "@/shared/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet } from "react-native";
import Animated, { ReduceMotion, useAnimatedStyle, withTiming } from "react-native-reanimated";
import type { Word } from "../model/word.types";

interface WordCardProps {
  word: Word;
  width: number;
}

export function WordCard({ word, width }: WordCardProps) {
  const { t } = useTranslation("activities");
  const isCompact = width < 110;
  const [revealed, setRevealed] = useState(false);
  const revealStyle = useAnimatedStyle(() => ({
    opacity: withTiming(revealed ? 1 : 0, { duration: 220, reduceMotion: ReduceMotion.System }),
  }), [revealed]);

  return (
    <Card
      padding="sm"
      radius="sm"
      border="default"
      style={[styles.card, isCompact && styles.compactCard, { width }]}
      onPress={() => setRevealed((previous) => !previous)}
      accessibilityRole="button"
      aria-expanded={revealed}
      accessibilityLabel={revealed ? `${word.english}, ${word.russian}` : word.english}
      accessibilityHint={t(revealed ? "hideTranslationHint" : "showTranslationHint")}
    >
      <Animated.View aria-hidden style={[styles.detail, revealStyle]}>
        {"image" in word.visual ? (
          <Image source={word.visual.image} resizeMode="contain" style={styles.picture} />
        ) : (
          <StyledIcon name={word.visual.icon} size={40} />
        )}
      </Animated.View>
      <StyledText
        variant={isCompact ? "bodySm" : "bodyMd"}
        accessibilityLanguage="en-US"
        style={styles.word}
      >
        {word.english}
      </StyledText>
      <Animated.View aria-hidden style={[styles.detail, revealStyle]}>
        <StyledText
          variant="bodySm"
          color="secondary"
          accessibilityLanguage="ru-RU"
          style={[styles.text, isCompact && styles.compactTranslation]}
        >
          {word.russian}
        </StyledText>
      </Animated.View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexShrink: 0, alignItems: "stretch", justifyContent: "center", gap: 4 },
  compactCard: { padding: 4 },
  compactTranslation: { letterSpacing: -0.3 },
  detail: { minHeight: 60, flexGrow: 1, alignItems: "center", justifyContent: "center" },
  picture: { width: "100%", height: 60 },
  word: { textAlign: "center", fontWeight: "600" },
  text: { textAlign: "center", maxWidth: "100%" },
});
