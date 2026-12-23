import { ActivityId } from "@/entities/activity";
import { Phrase } from "../model/phrase.types";
import { BATH_PHRASES } from "./bath.phrases";
import { BEDTIME_PHRASES } from "./bedtime.phrases";
import { BODY_PHRASES } from "./body.phrases";
import { FAMILY_PHRASES } from "./family.phrases";
import { HOME_PHRASES } from "./home.phrases";
import { MEAL_PHRASES } from "./meal.phrases";
import { MIRROR_PHRASES } from "./mirror.phrases";
import { MORNING_PHRASES } from "./morning.phrases";
import { PLAY_PHRASES } from "./play.phrases";
import { TABLE_PHRASES } from "./table.phrases";
import { TALK_PHRASES } from "./talk.phrases";

export * from "./phrase-audio.constant";

export const ACTIVITY_PHRASES: Record<ActivityId, Phrase[]> = {
  morning: MORNING_PHRASES,
  bath: BATH_PHRASES,
  body: BODY_PHRASES,
  play: PLAY_PHRASES,
  meal: MEAL_PHRASES,
  home: HOME_PHRASES,
  mirror: MIRROR_PHRASES,
  family: FAMILY_PHRASES,
  table: TABLE_PHRASES,
  talk: TALK_PHRASES,
  bedtime: BEDTIME_PHRASES,
};
