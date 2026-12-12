import {
  ActivityCover,
  getActivityTopics,
  type Activity,
  type ActivityTopic,
} from "@/entities/activity";
import { getActivityPhrases, PhraseCard } from "@/entities/phrase";
import { getTopicWords } from "@/entities/word";
import { IconButton, StyledText } from "@/shared/ui";
import { PageLayout } from "@/widgets/page-layout";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { ActivityTopics } from "./ActivityTopics";
import { ActivityWords } from "./ActivityWords";

interface ActivityPageProps {
  activity: Activity;
}

export function ActivityPage({ activity }: ActivityPageProps) {
  const activityId = activity.id;
  const router = useRouter();
  const { t } = useTranslation(["activities", "navigation"]);
  const topics = getActivityTopics(activityId);
  const [activeTopicId, setActiveTopicId] = useState<
    ActivityTopic["id"] | undefined
  >(topics[0]?.id);
  const phrases = getActivityPhrases(activityId);
  const visiblePhrases =
    activeTopicId === undefined
      ? phrases
      : phrases.filter((phrase) => phrase.topicId === activeTopicId);

  return (
    <PageLayout>
      <View style={styles.header}>
        <IconButton
          icon="arrow-back"
          accessibilityLabel={t("navigation:back")}
          onPress={() => router.dismissTo("/")}
        />
        <StyledText
          accessibilityRole="header"
          variant="headlineMd"
          style={styles.title}
        >
          {t(`${activityId}.title`)}
        </StyledText>
      </View>
      <View style={styles.cover}>
        <ActivityCover image={activity.image} />
      </View>
      {activeTopicId !== undefined && (
        <>
          <ActivityTopics
            topics={topics}
            activeTopicId={activeTopicId}
            onSelect={setActiveTopicId}
          />
          <ActivityWords
            key={activeTopicId}
            words={getTopicWords(activeTopicId)}
          />
        </>
      )}
      {visiblePhrases.map((phrase) => (
        <PhraseCard key={phrase.id} phrase={phrase} />
      ))}
      {activeTopicId !== undefined && visiblePhrases.length === 0 && (
        <StyledText color="secondary">{t("emptyTopic")}</StyledText>
      )}
    </PageLayout>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { flexShrink: 1 },
  cover: { borderRadius: 20, overflow: "hidden" },
});
