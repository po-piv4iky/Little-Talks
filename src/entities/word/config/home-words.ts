import type { TopicWords } from "../model/word.types";

export const HOME_WORDS_BY_TOPIC = {
  "home-carry": [
    {
      id: "m04-home-carry-w01",
      english: "come with me",
      russian: "пойдём со мной",
      phraseIds: ["m04-home-carry-p01"],
      visual: { icon: "walk-outline" },
    },
    {
      id: "m04-home-carry-w02",
      english: "pick you up",
      russian: "взять тебя на руки",
      phraseIds: ["m04-home-carry-p02"],
      visual: { icon: "arrow-up-circle-outline" },
    },
    {
      id: "m04-home-carry-w03",
      english: "tour",
      russian: "прогулка по дому",
      phraseIds: ["m04-home-carry-p05"],
      visual: { icon: "home-outline" },
    },
    {
      id: "m04-home-carry-w04",
      english: "which way",
      russian: "в какую сторону",
      phraseIds: ["m04-home-carry-p06"],
      visual: { icon: "trail-sign-outline" },
    },
    {
      id: "m04-home-carry-w05",
      english: "this way",
      russian: "сюда",
      phraseIds: ["m04-home-carry-p07"],
      visual: { icon: "arrow-forward-outline" },
    },
    {
      id: "m04-home-carry-w06",
      english: "little man",
      russian: "малыш",
      phraseIds: ["m04-home-carry-p08"],
      visual: { icon: "heart-outline" },
    },
  ],
} satisfies TopicWords<"home">;
