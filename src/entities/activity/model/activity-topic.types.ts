import type { TOPICS_BY_ACTIVITY } from "../config/topics-by-activity";
import type { ActivityId } from "./activity.types";

export type ActivityTopic = (typeof TOPICS_BY_ACTIVITY)[ActivityId][number];
