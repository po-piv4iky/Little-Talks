import { WordCard, type Word } from "@/entities/word";
import { IconButton, StyledText } from "@/shared/ui";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { enableMouseDrag } from "./enable-mouse-drag";

const CARD_GAP = 8;
const VISIBLE_CARDS = 3;
const EDGE_TOLERANCE = 1;

interface ActivityWordsProps {
  words: readonly Word[];
}

export function ActivityWords({ words }: ActivityWordsProps) {
  const { t } = useTranslation("activities");
  const [width, setWidth] = useState(0);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [offset, setOffset] = useState(0);

  const canScroll = words.length > VISIBLE_CARDS;
  const cardWidth = (width - (VISIBLE_CARDS - 1) * CARD_GAP) / VISIBLE_CARDS;
  const enableDrag = Platform.OS === "web" && canScroll && cardWidth > 0;
  useEffect(() => {
    const scroller = scrollRef.current;
    if (enableDrag && scroller instanceof HTMLElement) return enableMouseDrag(scroller);
  }, [enableDrag]);

  if (words.length === 0) return null;
  const step = cardWidth + CARD_GAP;
  const maxOffset = cardWidth > 0 ? Math.max(0, words.length - VISIBLE_CARDS) * step : 0;
  const position = Math.max(0, Math.min(offset, maxOffset));

  function scrollOneCard(direction: -1 | 1) {
    const index = direction === 1
      ? Math.floor((position + EDGE_TOLERANCE) / step) + 1
      : Math.ceil((position - EDGE_TOLERANCE) / step) - 1;
    scrollRef.current?.scrollTo({ x: Math.max(0, Math.min(index * step, maxOffset)), animated: true });
  }

  return (
    <View style={styles.section} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      <View style={styles.header}>
        <StyledText style={styles.title} accessibilityRole="header" variant="titleMd">
          {t("vocabulary")}
        </StyledText>
        {canScroll && (
          <>
            <IconButton
              icon="chevron-back"
              accessibilityLabel={t("previousWord")}
              disabled={position <= EDGE_TOLERANCE}
              onPress={() => scrollOneCard(-1)}
            />
            <IconButton
              icon="chevron-forward"
              accessibilityLabel={t("nextWord")}
              disabled={maxOffset - position <= EDGE_TOLERANCE}
              onPress={() => scrollOneCard(1)}
            />
          </>
        )}
      </View>
      {cardWidth > 0 && (
        <ScrollView
          ref={scrollRef}
          horizontal
          onScroll={(event) => setOffset(event.nativeEvent.contentOffset.x)}
          scrollEventThrottle={16}
          contentContainerStyle={styles.cards}
          snapToInterval={step}
          decelerationRate="fast"
          style={enableDrag && styles.draggable}
          scrollEnabled={canScroll || Platform.OS === "web"}
          showsHorizontalScrollIndicator={false}
        >
          {words.map((word) => (
            <WordCard key={word.id} word={word} width={cardWidth} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 12 },
  header: { flexDirection: "row", alignItems: "center" },
  title: { flex: 1 },
  cards: { gap: CARD_GAP },
  draggable: { userSelect: "none" },
});
