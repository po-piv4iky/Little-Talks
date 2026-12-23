import type { TopicWords } from "../model/word.types";

export const TABLE_WORDS_BY_TOPIC = {
  "table-spoon": [
    {
      id: "m04-table-spoon-w01",
      english: "shiny",
      russian: "блестящий",
      phraseIds: ["m04-table-spoon-p01"],
      visual: { icon: "sparkles-outline" },
    },
    {
      id: "m04-table-spoon-w02",
      english: "spoon",
      russian: "ложка",
      phraseIds: [
        "m04-table-spoon-p02",
        "m04-table-spoon-p08",
      ],
      visual: { image: require("@/assets/images/words/spoon.png") },
    },
    {
      id: "m04-table-spoon-w03",
      english: "shines",
      russian: "блестит",
      phraseIds: ["m04-table-spoon-p03"],
      visual: { icon: "sunny-outline" },
    },
    {
      id: "m04-table-spoon-w04",
      english: "turn",
      russian: "повернуть",
      phraseIds: ["m04-table-spoon-p04"],
      visual: { icon: "refresh-outline" },
    },
    {
      id: "m04-table-spoon-w05",
      english: "face",
      russian: "лицо",
      phraseIds: [
        "m04-table-spoon-p05",
        "m04-table-spoon-p06",
      ],
      visual: { icon: "happy-outline" },
    },
    {
      id: "m04-table-spoon-w06",
      english: "upside down",
      russian: "вверх ногами",
      phraseIds: ["m04-table-spoon-p07"],
      visual: { icon: "arrow-down-circle-outline" },
    },
  ],
} satisfies TopicWords<"table">;
