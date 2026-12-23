import {
  ACTIVITIES,
  getActivityTopics,
  type Activity,
  type AgeFilter,
} from "@/entities/activity";
import { getActivityPhrases } from "@/entities/phrase";
import { isPhraseVisible } from "./filter-phrases";

export function getVisibleActivities(ageFilter: AgeFilter): readonly Activity[] {
  return ACTIVITIES.filter(({ id }) => {
    const topics = getActivityTopics(id);
    return getActivityPhrases(id).some(
      (phrase) =>
        isPhraseVisible(phrase, ageFilter) &&
        topics.some((topic) => topic.id === phrase.topicId),
    );
  });
}
