import type { TopicWords } from "../model/word.types";

export const MIRROR_WORDS_BY_TOPIC = {
  "mirror-hello": [
    {
      id: "m04-mirror-hello-w01",
      english: "mirror",
      russian: "зеркало",
      phraseIds: ["m04-mirror-hello-p01"],
      visual: { image: require("@/assets/images/words/shared/mirror.png") },
    },
    {
      id: "m04-mirror-hello-w02",
      english: "who",
      russian: "кто",
      phraseIds: [
        "m04-mirror-hello-p02",
        "m04-mirror-hello-p07",
      ],
      visual: { icon: "help-circle-outline" },
    },
    {
      id: "m04-mirror-hello-w03",
      english: "you",
      russian: "ты",
      phraseIds: [
        "m04-mirror-hello-p03",
        "m04-mirror-hello-p04",
        "m04-mirror-hello-p08",
      ],
      visual: { icon: "person-outline" },
    },
    {
      id: "m04-mirror-hello-w04",
      english: "beautiful",
      russian: "красивый",
      phraseIds: ["m04-mirror-hello-p05"],
      visual: { icon: "sparkles-outline" },
    },
    {
      id: "m04-mirror-hello-w05",
      english: "smile",
      russian: "улыбка",
      phraseIds: ["m04-mirror-hello-p06"],
      visual: { image: require("@/assets/images/words/shared/smile.png") },
    },
    {
      id: "m04-mirror-hello-w06",
      english: "handsome",
      russian: "красивый",
      phraseIds: ["m04-mirror-hello-p07"],
      visual: { icon: "star-outline" },
    },
  ],
} satisfies TopicWords<"mirror">;
