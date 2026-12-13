import {
  ActivityCover,
  getActivityTopics,
  type Activity,
  type ActivityTopic,
} from "@/entities/activity";
import { getActivityPhrases, PHRASE_AUDIO, PhraseCard } from "@/entities/phrase";
import { getTopicWords } from "@/entities/word";
import { PlayPhraseButton, usePhraseAudio } from "@/features/play-phrase";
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
  const { playPhrase, activePhraseId, isBusy, error } = usePhraseAudio();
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
      {error && (
        <StyledText accessibilityRole="alert" color="error">
          {t(error === "AUDIO_NOT_FOUND" ? "audioUnavailable" : "audioPlaybackFailed")}
        </StyledText>
      )}
      {visiblePhrases.map((phrase) => (
        <PhraseCard
          key={phrase.id}
          phrase={phrase}
          isActive={activePhraseId === phrase.id}
          action={
            <PlayPhraseButton
              phrase={phrase}
              disabled={isBusy || !phrase.audioKey || PHRASE_AUDIO[phrase.audioKey] == null}
              onPlay={playPhrase}
            />
          }
        />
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
