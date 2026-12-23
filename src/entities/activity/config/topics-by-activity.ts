import type { ActivityId } from "../model/activity.types";
import { MORNING_TOPICS } from "./morning-topics";

type TopicsByActivity = {
  [A in ActivityId]: readonly {
    id: `${A}-${string}`;
    activityId: A;
    titleKey: `${A}.topics.${string}`;
  }[];
};

export const TOPICS_BY_ACTIVITY = {
  morning: MORNING_TOPICS,
  bath: [
    { id: "bath-water", activityId: "bath", titleKey: "bath.topics.water" },
    { id: "bath-washing", activityId: "bath", titleKey: "bath.topics.washing" },
    { id: "bath-bubbles", activityId: "bath", titleKey: "bath.topics.bubbles" },
    { id: "bath-drying", activityId: "bath", titleKey: "bath.topics.drying" },
  ],
  body: [
    { id: "body-toes", activityId: "body", titleKey: "body.topics.toes" },
    { id: "body-movement", activityId: "body", titleKey: "body.topics.movement" },
    { id: "body-massage", activityId: "body", titleKey: "body.topics.massage" },
    { id: "body-getting-ready", activityId: "body", titleKey: "body.topics.gettingReady" },
  ],
  play: [
    { id: "play-blocks", activityId: "play", titleKey: "play.topics.blocks" },
    { id: "play-ball", activityId: "play", titleKey: "play.topics.ball" },
    { id: "play-park", activityId: "play", titleKey: "play.topics.park" },
    { id: "play-tidying", activityId: "play", titleKey: "play.topics.tidying" },
  ],
  meal: [
    { id: "meal-table", activityId: "meal", titleKey: "meal.topics.table" },
    { id: "meal-tastes", activityId: "meal", titleKey: "meal.topics.tastes" },
    { id: "meal-drinks", activityId: "meal", titleKey: "meal.topics.drinks" },
    { id: "meal-finished", activityId: "meal", titleKey: "meal.topics.finished" },
  ],
  bedtime: [
    { id: "bedtime-pajamas", activityId: "bedtime", titleKey: "bedtime.topics.pajamas" },
    { id: "bedtime-story", activityId: "bedtime", titleKey: "bedtime.topics.story" },
    { id: "bedtime-night", activityId: "bedtime", titleKey: "bedtime.topics.night" },
    { id: "bedtime-goodnight", activityId: "bedtime", titleKey: "bedtime.topics.goodnight" },
  ],
  mirror: [
    { id: "mirror-hello", activityId: "mirror", titleKey: "mirror.topics.hello" },
  ],
} as const satisfies TopicsByActivity;
