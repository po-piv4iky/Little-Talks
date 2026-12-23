import { ActivityCover, type Activity, type ActivityTopic } from "@/entities/activity";
import { PHRASE_AUDIO, PhraseCard } from "@/entities/phrase";
import { useSettingsStore } from "@/entities/settings";
import { getFilteredActivity } from "@/features/filter-by-age";
import { PlayPhraseButton, usePhraseAudio } from "@/features/play-phrase";
import { IconButton, StyledText } from "@/shared/ui";
import { PageLayout } from "@/widgets/page-layout";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { ActivityTopics } from "./ActivityTopics";
import { ActivityUnavailable } from "./ActivityUnavailable";
import { ActivityWords } from "./ActivityWords";

interface ActivityPageProps {
  activity: Activity;
}

export function ActivityPage({ activity }: ActivityPageProps) {
  const activityId = activity.id;
  const { playPhrase, activePhraseId, isBusy, error } = usePhraseAudio();
  const router = useRouter();
  const { t } = useTranslation(["activities", "navigation"]);
  const ageFilter = useSettingsStore((state) => state.ageFilter);
  const topics = getFilteredActivity(activityId, ageFilter);
  const [selectedTopicId, setSelectedTopicId] = useState<ActivityTopic["id"]>();
  const activeTopic =
    topics.find(({ topic }) => topic.id === selectedTopicId) ?? topics[0];
  const goHome = () => router.dismissTo("/");

  return (
    <PageLayout>
      <View style={styles.header}>
        <IconButton
          icon="arrow-back"
          accessibilityLabel={t("navigation:back")}
          onPress={goHome}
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
      {activeTopic ? (
        <>
          <ActivityTopics
            topics={topics.map(({ topic }) => topic)}
            activeTopicId={activeTopic.topic.id}
            onSelect={setSelectedTopicId}
          />
          <ActivityWords
            key={`${ageFilter}:${activeTopic.topic.id}`}
            words={activeTopic.words}
          />
        </>
      ) : (
        <ActivityUnavailable onGoHome={goHome} />
      )}
      {activeTopic && error && (
        <StyledText accessibilityRole="alert" color="error">
          {t(error === "AUDIO_NOT_FOUND" ? "audioUnavailable" : "audioPlaybackFailed")}
        </StyledText>
      )}
      {activeTopic?.phrases.map((phrase) => (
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
    </PageLayout>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { flexShrink: 1 },
  cover: { borderRadius: 20, overflow: "hidden" },
});
