import type { TopicWords } from "../model/word.types";

export const FAMILY_WORDS_BY_TOPIC = {
  "family-find": [
    {
      id: "m04-family-find-w01",
      english: "hear",
      russian: "слышать",
      phraseIds: ["m04-family-find-p01"],
      visual: { image: require("@/assets/images/words/shared/hear.png") },
    },
    {
      id: "m04-family-find-w02",
      english: "someone",
      russian: "кто-то",
      phraseIds: ["m04-family-find-p01"],
      visual: { icon: "person-outline" },
    },
    {
      id: "m04-family-find-w03",
      english: "voice",
      russian: "голос",
      phraseIds: ["m04-family-find-p02"],
      visual: { icon: "volume-medium-outline" },
    },
    {
      id: "m04-family-find-w04",
      english: "Mommy",
      russian: "мама",
      phraseIds: [
        "m04-family-find-p03",
        "m04-family-find-p05",
        "m04-family-find-p08",
      ],
      visual: { icon: "woman-outline" },
    },
    {
      id: "m04-family-find-w05",
      english: "looking for",
      russian: "ищем",
      phraseIds: ["m04-family-find-p06"],
      visual: { icon: "search-outline" },
    },
    {
      id: "m04-family-find-w06",
      english: "found",
      russian: "нашли",
      phraseIds: ["m04-family-find-p08"],
      visual: { icon: "checkmark-circle-outline" },
    },
  ],
  "family-cooking": [
    {
      id: "m04-family-cooking-w01",
      english: "cooking",
      russian: "готовит",
      phraseIds: ["m04-family-cooking-p02"],
      visual: { icon: "flame-outline" },
    },
    {
      id: "m04-family-cooking-w02",
      english: "lunch",
      russian: "обед",
      phraseIds: ["m04-family-cooking-p02"],
      visual: { icon: "restaurant-outline" },
    },
    {
      id: "m04-family-cooking-w03",
      english: "soup",
      russian: "суп",
      phraseIds: [
        "m04-family-cooking-p04",
        "m04-family-cooking-p06",
      ],
      visual: { image: require("@/assets/images/words/shared/soup.png") },
    },
    {
      id: "m04-family-cooking-w04",
      english: "pot",
      russian: "кастрюля",
      phraseIds: ["m04-family-cooking-p05"],
      visual: { image: require("@/assets/images/words/shared/pot.png") },
    },
    {
      id: "m04-family-cooking-w05",
      english: "stirring",
      russian: "помешивает",
      phraseIds: ["m04-family-cooking-p06"],
      visual: { image: require("@/assets/images/words/shared/stir.png") },
    },
    {
      id: "m04-family-cooking-w06",
      english: "spoon",
      russian: "ложка",
      phraseIds: ["m04-family-cooking-p07"],
      visual: { image: require("@/assets/images/words/spoon.png") },
    },
  ],
} satisfies TopicWords<"family">;
