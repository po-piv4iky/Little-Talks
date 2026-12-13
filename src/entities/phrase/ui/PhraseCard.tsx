import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { useAppTheme } from "@/shared/theme";
import { StyledText } from "@/shared/ui";

import type { Phrase } from "../model/phrase.types";

interface PhraseCardProps {
  phrase: Phrase;
  action: ReactNode;
  isActive: boolean;
}

export function PhraseCard({ phrase, action, isActive }: PhraseCardProps) {
  const { colors } = useAppTheme();
  const backgroundColor = isActive ? colors.surfaceTertiary : colors.surface;

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <StyledText variant="titleMd" style={styles.english}>
          {phrase.english}
        </StyledText>

        {action}
      </View>

      <StyledText variant="bodyMd" color="secondary">
        {phrase.russian}
      </StyledText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 18,
    gap: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  english: { flex: 1 },
});
