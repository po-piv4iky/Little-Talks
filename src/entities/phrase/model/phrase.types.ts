import type { ActivityId, ActivityTopic } from "@/entities/activity";

export type Phrase = {
  id: string;
  activityId: ActivityId;
  topicId: ActivityTopic["id"];
  english: string;
  russian: string;
  isFeatured?: boolean;
};
