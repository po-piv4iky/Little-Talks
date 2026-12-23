import type { ActivityTopic } from "@/entities/activity";
import {
  MORNING_WORDS_BY_TOPIC,
  BATH_WORDS_BY_TOPIC,
  BODY_WORDS_BY_TOPIC,
  PLAY_WORDS_BY_TOPIC,
  MEAL_WORDS_BY_TOPIC,
  HOME_WORDS_BY_TOPIC,
  MIRROR_WORDS_BY_TOPIC,
  FAMILY_WORDS_BY_TOPIC,
  TABLE_WORDS_BY_TOPIC,
  TALK_WORDS_BY_TOPIC,
  BEDTIME_WORDS_BY_TOPIC,
} from "../config";
import type { Word } from "./word.types";

const wordsByTopic = {
  ...MORNING_WORDS_BY_TOPIC,
  ...BATH_WORDS_BY_TOPIC,
  ...BODY_WORDS_BY_TOPIC,
  ...PLAY_WORDS_BY_TOPIC,
  ...MEAL_WORDS_BY_TOPIC,
  ...HOME_WORDS_BY_TOPIC,
  ...MIRROR_WORDS_BY_TOPIC,
  ...FAMILY_WORDS_BY_TOPIC,
  ...TABLE_WORDS_BY_TOPIC,
  ...TALK_WORDS_BY_TOPIC,
  ...BEDTIME_WORDS_BY_TOPIC,
} satisfies Record<ActivityTopic["id"], readonly Word[]>;

export function getTopicWords(topicId: ActivityTopic["id"]): readonly Word[] {
  return wordsByTopic[topicId] ?? [];
}
