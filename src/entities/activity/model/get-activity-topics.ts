import { TOPICS_BY_ACTIVITY } from "../config/topics-by-activity";
import type { ActivityTopic } from "./activity-topic.types";
import type { ActivityId } from "./activity.types";

export function getActivityTopics(activityId: ActivityId): readonly ActivityTopic[] {
  return TOPICS_BY_ACTIVITY[activityId];
}
