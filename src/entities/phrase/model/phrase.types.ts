import type { ActivityId, ActivityTopic, AgeGroupId } from "@/entities/activity";

export type Phrase = {
  id: string;
  activityId: ActivityId;
  topicId: ActivityTopic["id"];
  ageGroups?: readonly AgeGroupId[];
  audioKey?: string;
  english: string;
  russian: string;
};
