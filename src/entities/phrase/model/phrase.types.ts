import type { ActivityId, ActivityTopic } from "@/entities/activity";

export type Phrase = {
  id: string;
  activityId: ActivityId;
  topicId: ActivityTopic["id"];
  audioKey?: string;
  english: string;
  russian: string;
};
