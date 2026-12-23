import type { TopicWords } from "../model/word.types";

export const BEDTIME_WORDS_BY_TOPIC = {
  "bedtime-pajamas": [
    {
      id: "bedtime-pajamas", english: "pajamas", russian: "пижама",
      visual: { image: require("@/assets/images/words/bedtime/pajamas.png") },
    },
    {
      id: "bedtime-sleeve", english: "a sleeve", russian: "рукав",
      visual: { image: require("@/assets/images/words/bedtime/sleeve.png") },
    },
    {
      id: "bedtime-button", english: "a button", russian: "пуговица",
      visual: { image: require("@/assets/images/words/bedtime/button.png") },
    },
    {
      id: "bedtime-soft", english: "soft", russian: "мягкий",
      visual: { image: require("@/assets/images/words/bedtime/soft.png") },
    },
    {
      id: "bedtime-pajamas-drawer", english: "a drawer", russian: "выдвижной ящик",
      visual: { image: require("@/assets/images/words/shared/drawer.png") },
    },
    {
      id: "bedtime-pajamas-stripes", english: "stripes", russian: "полоски",
      visual: { image: require("@/assets/images/words/shared/stripes.png") },
    },
    {
      id: "bedtime-pajamas-top", english: "a top", russian: "верх от пижамы",
      visual: { image: require("@/assets/images/words/shared/pajama-top.png") },
    },
    {
      id: "bedtime-pajamas-pants", english: "pants", russian: "штаны",
      visual: { image: require("@/assets/images/words/get-dressed.png") },
    },
    {
      id: "bedtime-pajamas-inside-out", english: "inside out", russian: "наизнанку",
      visual: { image: require("@/assets/images/words/shared/inside-out.png") },
    },
    {
      id: "bedtime-pajamas-zipper", english: "a zipper", russian: "молния на одежде",
      visual: { image: require("@/assets/images/words/shared/zipper.png") },
    },
  ],
  "bedtime-story": [
    {
      id: "bedtime-book", english: "a book", russian: "книга",
      visual: { image: require("@/assets/images/words/bedtime/book.png") },
    },
    {
      id: "bedtime-page", english: "a page", russian: "страница",
      visual: { image: require("@/assets/images/words/bedtime/page.png") },
    },
    {
      id: "bedtime-story", english: "a story", russian: "история",
      visual: { image: require("@/assets/images/words/bedtime/story.png") },
    },
    {
      id: "bedtime-turn-the-page", english: "turn the page", russian: "переворачивать страницу",
      visual: { image: require("@/assets/images/words/bedtime/turn-the-page.png") },
    },
    {
      id: "bedtime-story-cover", english: "a cover", russian: "обложка",
      visual: { image: require("@/assets/images/words/shared/cover.png") },
    },
    {
      id: "bedtime-story-picture", english: "a picture", russian: "картинка",
      visual: { image: require("@/assets/images/words/shared/picture.png") },
    },
    {
      id: "bedtime-story-rabbit", english: "a rabbit", russian: "кролик",
      visual: { image: require("@/assets/images/words/shared/rabbit.png") },
    },
    {
      id: "bedtime-story-hide", english: "hide", russian: "прятаться",
      visual: { image: require("@/assets/images/words/shared/hide.png") },
    },
    {
      id: "bedtime-story-whisper", english: "whisper", russian: "шептать",
      visual: { image: require("@/assets/images/words/shared/whisper.png") },
    },
    {
      id: "bedtime-story-end", english: "the end", russian: "конец",
      visual: { image: require("@/assets/images/words/shared/end.png") },
    },
  ],
  "bedtime-night": [
    {
      id: "bedtime-moon", english: "the moon", russian: "луна",
      visual: { image: require("@/assets/images/words/bedtime/moon.png") },
    },
    {
      id: "bedtime-star", english: "a star", russian: "звезда",
      visual: { image: require("@/assets/images/words/bedtime/star.png") },
    },
    {
      id: "bedtime-sky", english: "the sky", russian: "небо",
      visual: { image: require("@/assets/images/words/bedtime/sky.png") },
    },
    {
      id: "bedtime-dark", english: "dark", russian: "тёмный",
      visual: { image: require("@/assets/images/words/bedtime/dark.png") },
    },
    {
      id: "bedtime-night-window", english: "a window", russian: "окно",
      visual: { image: require("@/assets/images/words/shared/window.png") },
    },
    {
      id: "bedtime-night-cloud", english: "a cloud", russian: "облако",
      visual: { image: require("@/assets/images/words/bedtime/sky.png") },
    },
    {
      id: "bedtime-night-bright", english: "bright", russian: "яркий",
      visual: { image: require("@/assets/images/words/shared/bright.png") },
    },
    {
      id: "bedtime-night-streetlight", english: "a streetlight", russian: "уличный фонарь",
      visual: { image: require("@/assets/images/words/shared/streetlight.png") },
    },
    {
      id: "bedtime-night-quiet", english: "quiet", russian: "тихий",
      visual: { image: require("@/assets/images/words/shared/quiet.png") },
    },
    {
      id: "bedtime-night-rain", english: "rain", russian: "дождь",
      visual: { image: require("@/assets/images/words/shared/rain.png") },
    },
  ],
  "bedtime-memories": [
    {
      id: "m04-bedtime-memories-w01",
      english: "mirror",
      russian: "зеркало",
      phraseIds: ["m04-bedtime-memories-p02"],
      visual: { image: require("@/assets/images/words/shared/mirror.png") },
    },
    {
      id: "m04-bedtime-memories-w02",
      english: "smiled",
      russian: "улыбнулся",
      phraseIds: ["m04-bedtime-memories-p03"],
      visual: { image: require("@/assets/images/words/shared/smile.png") },
    },
    {
      id: "m04-bedtime-memories-w03",
      english: "watched",
      russian: "наблюдали",
      phraseIds: ["m04-bedtime-memories-p04"],
      visual: { icon: "eye-outline" },
    },
    {
      id: "m04-bedtime-memories-w04",
      english: "soup",
      russian: "суп",
      phraseIds: ["m04-bedtime-memories-p04"],
      visual: { image: require("@/assets/images/words/shared/soup.png") },
    },
    {
      id: "m04-bedtime-memories-w05",
      english: "laughed",
      russian: "смеялся",
      phraseIds: ["m04-bedtime-memories-p06"],
      visual: { image: require("@/assets/images/words/shared/funny.png") },
    },
    {
      id: "m04-bedtime-memories-w06",
      english: "favorite",
      russian: "любимый",
      phraseIds: ["m04-bedtime-memories-p07"],
      visual: { icon: "heart-outline" },
    },
  ],
  "bedtime-goodnight": [
    {
      id: "bedtime-pillow", english: "a pillow", russian: "подушка",
      visual: { image: require("@/assets/images/words/bedtime/pillow.png") },
    },
    {
      id: "bedtime-blanket", english: "a blanket", russian: "одеяло",
      visual: { image: require("@/assets/images/words/bedtime/blanket.png") },
    },
    {
      id: "bedtime-cozy", english: "cozy", russian: "уютный",
      visual: { image: require("@/assets/images/words/bedtime/cozy.png") },
    },
    {
      id: "bedtime-goodnight", english: "goodnight", russian: "спокойной ночи",
      visual: { image: require("@/assets/images/words/bedtime/goodnight.png") },
    },
    {
      id: "bedtime-goodnight-tuck-in", english: "tuck in", russian: "укрывать одеялом перед сном",
      visual: { image: require("@/assets/images/words/bedtime/blanket.png") },
    },
    {
      id: "bedtime-goodnight-night-light", english: "a night-light", russian: "ночник",
      visual: { image: require("@/assets/images/words/shared/night-light.png") },
    },
    {
      id: "bedtime-goodnight-lullaby", english: "a lullaby", russian: "колыбельная",
      visual: { image: require("@/assets/images/words/shared/lullaby.png") },
    },
    {
      id: "bedtime-goodnight-eyes", english: "eyes", russian: "глаза",
      visual: { image: require("@/assets/images/words/shared/eyes.png") },
    },
    {
      id: "bedtime-goodnight-beside", english: "beside", russian: "рядом с",
      visual: { image: require("@/assets/images/words/shared/beside.png") },
    },
    {
      id: "bedtime-goodnight-tomorrow", english: "tomorrow", russian: "завтра",
      visual: { image: require("@/assets/images/words/shared/tomorrow.png") },
    },
  ],
} satisfies TopicWords<"bedtime">;
