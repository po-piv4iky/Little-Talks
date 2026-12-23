import type { TopicWords } from "../model/word.types";

export const TALK_WORDS_BY_TOPIC = {
  "talk-replies": [
    {
      id: "m04-talk-replies-w01",
      english: "really",
      russian: "правда",
      phraseIds: ["m04-talk-replies-p01"],
      visual: { icon: "help-circle-outline" },
    },
    {
      id: "m04-talk-replies-w02",
      english: "think",
      russian: "думать",
      phraseIds: ["m04-talk-replies-p02"],
      visual: { icon: "bulb-outline" },
    },
    {
      id: "m04-talk-replies-w03",
      english: "more",
      russian: "ещё",
      phraseIds: ["m04-talk-replies-p03"],
      visual: { icon: "chatbubble-ellipses-outline" },
    },
    {
      id: "m04-talk-replies-w04",
      english: "listening",
      russian: "слушаю",
      phraseIds: ["m04-talk-replies-p04"],
      visual: { image: require("@/assets/images/words/shared/listen.png") },
    },
    {
      id: "m04-talk-replies-w05",
      english: "happened",
      russian: "случилось",
      phraseIds: ["m04-talk-replies-p05"],
      visual: { icon: "time-outline" },
    },
    {
      id: "m04-talk-replies-w06",
      english: "story",
      russian: "история",
      phraseIds: ["m04-talk-replies-p07"],
      visual: { icon: "chatbubbles-outline" },
    },
  ],
} satisfies TopicWords<"talk">;
