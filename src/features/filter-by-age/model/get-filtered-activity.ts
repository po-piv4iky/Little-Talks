import {
  getActivityTopics,
  type ActivityId,
  type ActivityTopic,
  type AgeFilter,
} from "@/entities/activity";
import { getActivityPhrases, type Phrase } from "@/entities/phrase";
import { getTopicWords, type Word } from "@/entities/word";
import { filterPhrases } from "./filter-phrases";
import { filterWords } from "./filter-words";

export type FilteredTopic = {
  topic: ActivityTopic;
  phrases: readonly Phrase[];
  words: readonly Word[];
};

export function getFilteredActivity(
  activityId: ActivityId,
  ageFilter: AgeFilter,
): readonly FilteredTopic[] {
  const visiblePhrases = filterPhrases(getActivityPhrases(activityId), ageFilter);
  const result: FilteredTopic[] = [];

  for (const topic of getActivityTopics(activityId)) {
    const phrases = visiblePhrases.filter((phrase) => phrase.topicId === topic.id);
    if (phrases.length === 0) continue;

    const words = filterWords(getTopicWords(topic.id), phrases, ageFilter);
    result.push({ topic, phrases, words });
  }

  return result;
}
