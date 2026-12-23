import type { TopicWords } from "../model/word.types";

export const MORNING_WORDS_BY_TOPIC = {
  "morning-waking-up": [
    {
      id: "m04-morning-waking-up-w01",
      english: "morning",
      russian: "утро",
      phraseIds: ["m04-morning-waking-up-p01"],
      visual: { icon: "sunny-outline" },
    },
    {
      id: "m04-morning-waking-up-w02",
      english: "baby",
      russian: "малыш",
      phraseIds: ["m04-morning-waking-up-p01"],
      visual: { icon: "happy-outline" },
    },
    {
      id: "m04-morning-waking-up-w04",
      english: "awake",
      russian: "не спит",
      phraseIds: ["m04-morning-waking-up-p03"],
      visual: { image: require("@/assets/images/words/wake-up.png") },
    },
    {
      id: "m04-morning-waking-up-w05",
      english: "sleepy",
      russian: "сонный",
      phraseIds: ["m04-morning-waking-up-p05"],
      visual: { image: require("@/assets/images/words/sleepy.png") },
    },
    {
      id: "m04-morning-waking-up-w06",
      english: "eyes",
      russian: "глаза",
      phraseIds: ["m04-morning-waking-up-p05"],
      visual: { image: require("@/assets/images/words/shared/eyes.png") },
    },
    {
      id: "wake-up", english: "wake up", russian: "просыпаться",
      visual: { image: require("@/assets/images/words/wake-up.png") },
    },
    {
      id: "get-up", english: "get up", russian: "вставать",
      visual: { image: require("@/assets/images/words/get-up.png") },
    },
    {
      id: "stretch", english: "stretch", russian: "потягиваться",
      visual: { image: require("@/assets/images/words/stretch.png") },
    },
    {
      id: "curtains", english: "curtains", russian: "шторы",
      phraseIds: ["morning-4"],
      visual: { image: require("@/assets/images/words/curtains.png") },
    },
    {
      id: "morning-waking-up-minute", english: "a minute", russian: "минута",
      visual: { image: require("@/assets/images/words/shared/minute.png") },
    },
    {
      id: "morning-waking-up-hear", english: "hear", russian: "слышать",
      visual: { image: require("@/assets/images/words/shared/hear.png") },
    },
    {
      id: "morning-waking-up-outside", english: "outside", russian: "на улице",
      visual: { image: require("@/assets/images/words/shared/outside.png") },
    },
    {
      id: "morning-waking-up-slippers", english: "slippers", russian: "тапочки",
      visual: { image: require("@/assets/images/words/shared/slippers.png") },
    },
    {
      id: "morning-waking-up-bed", english: "a bed", russian: "кровать",
      visual: { image: require("@/assets/images/words/shared/bed.png") },
    },
    {
      id: "morning-waking-up-under", english: "under", russian: "под",
      visual: { image: require("@/assets/images/words/shared/under.png") },
    },
  ],
  "morning-affectionate-talk": [
    {
      id: "sweetheart", english: "sweetheart", russian: "солнышко (обращение)",
      phraseIds: ["morning-1"],
      visual: { image: require("@/assets/images/words/sweetheart.png") },
    },
    {
      id: "hug", english: "a hug", russian: "объятие",
      visual: { image: require("@/assets/images/words/hug.png") },
    },
    {
      id: "kiss", english: "a kiss", russian: "поцелуй",
      visual: { image: require("@/assets/images/words/kiss.png") },
    },
    {
      id: "cuddle", english: "cuddle", russian: "обниматься",
      visual: { image: require("@/assets/images/words/cuddle.png") },
    },
    {
      id: "morning-affectionate-talk-smile", english: "a smile", russian: "улыбка",
      visual: { image: require("@/assets/images/words/shared/smile.png") },
    },
    {
      id: "morning-affectionate-talk-cheek", english: "a cheek", russian: "щека",
      visual: { image: require("@/assets/images/words/kiss.png") },
    },
    {
      id: "morning-affectionate-talk-hand", english: "a hand", russian: "рука (кисть)",
      visual: { image: require("@/assets/images/words/bath/hand.png") },
    },
    {
      id: "morning-affectionate-talk-hold", english: "hold", russian: "держать",
      visual: { image: require("@/assets/images/words/shared/hold.png") },
    },
    {
      id: "morning-affectionate-talk-love", english: "love", russian: "любить",
      visual: { image: require("@/assets/images/words/shared/love.png") },
    },
    {
      id: "morning-affectionate-talk-wave", english: "a wave", russian: "взмах рукой",
      visual: { image: require("@/assets/images/words/shared/wave.png") },
    },
  ],
  "morning-planning": [
    {
      id: "first", english: "first", russian: "сначала",
      visual: { image: require("@/assets/images/words/first.png") },
    },
    {
      id: "then", english: "then", russian: "потом",
      visual: { image: require("@/assets/images/words/then.png") },
    },
    {
      id: "today", english: "today", russian: "сегодня",
      visual: { image: require("@/assets/images/words/today.png") },
    },
    {
      id: "get-dressed", english: "get dressed", russian: "одеваться",
      visual: { image: require("@/assets/images/words/get-dressed.png") },
    },
    {
      id: "morning-planning-walk", english: "a walk", russian: "прогулка",
      visual: { image: require("@/assets/images/words/shared/walk.png") },
    },
    {
      id: "morning-planning-shoes", english: "shoes", russian: "обувь",
      visual: { image: require("@/assets/images/words/shared/shoes.png") },
    },
    {
      id: "morning-planning-bag", english: "a bag", russian: "сумка",
      visual: { image: require("@/assets/images/words/shared/bag.png") },
    },
    {
      id: "morning-planning-snack", english: "a snack", russian: "перекус",
      visual: { image: require("@/assets/images/words/shared/snack.png") },
    },
    {
      id: "morning-planning-ears", english: "ears", russian: "уши",
      visual: { image: require("@/assets/images/words/shared/ears.png") },
    },
    {
      id: "morning-planning-later", english: "later", russian: "позже",
      visual: { image: require("@/assets/images/words/shared/later.png") },
    },
  ],
  "morning-questions-and-answers": [
    {
      id: "sleep", english: "sleep", russian: "спать",
      phraseIds: ["morning-2"],
      visual: { image: require("@/assets/images/words/sleep.png") },
    },
    {
      id: "well", english: "well", russian: "хорошо",
      phraseIds: ["morning-2"],
      visual: { image: require("@/assets/images/words/well.png") },
    },
    {
      id: "sleepy", english: "sleepy", russian: "сонный",
      visual: { image: require("@/assets/images/words/sleepy.png") },
    },
    {
      id: "dream", english: "a dream", russian: "сновидение",
      visual: { image: require("@/assets/images/words/dream.png") },
    },
    {
      id: "morning-questions-and-answers-funny", english: "funny", russian: "забавный",
      visual: { image: require("@/assets/images/words/shared/funny.png") },
    },
    {
      id: "morning-questions-and-answers-hungry", english: "hungry", russian: "голодный",
      visual: { image: require("@/assets/images/words/shared/hungry.png") },
    },
    {
      id: "morning-questions-and-answers-thirsty", english: "thirsty", russian: "хочется пить",
      visual: { image: require("@/assets/images/words/meal/thirsty.png") },
    },
    {
      id: "morning-questions-and-answers-water", english: "water", russian: "вода",
      visual: { image: require("@/assets/images/words/bath/water.png") },
    },
    {
      id: "morning-questions-and-answers-ready", english: "ready", russian: "готовый",
      visual: { image: require("@/assets/images/words/shared/ready.png") },
    },
    {
      id: "morning-questions-and-answers-help", english: "help", russian: "помогать",
      visual: { image: require("@/assets/images/words/shared/help.png") },
    },
  ],
  "morning-breakfast": [
    {
      id: "breakfast", english: "breakfast", russian: "завтрак",
      visual: { image: require("@/assets/images/words/breakfast.png") },
    },
    {
      id: "porridge", english: "porridge", russian: "каша",
      visual: { image: require("@/assets/images/words/porridge.png") },
    },
    {
      id: "milk", english: "milk", russian: "молоко",
      visual: { image: require("@/assets/images/words/milk.png") },
    },
    {
      id: "spoon", english: "a spoon", russian: "ложка",
      visual: { image: require("@/assets/images/words/spoon.png") },
    },
    {
      id: "morning-breakfast-egg", english: "an egg", russian: "яйцо",
      visual: { image: require("@/assets/images/words/shared/egg.png") },
    },
    {
      id: "morning-breakfast-toast", english: "toast", russian: "поджаренный хлеб",
      visual: { image: require("@/assets/images/words/shared/toast.png") },
    },
    {
      id: "morning-breakfast-stir", english: "stir", russian: "размешивать",
      visual: { image: require("@/assets/images/words/shared/stir.png") },
    },
    {
      id: "morning-breakfast-bowl", english: "a bowl", russian: "миска",
      visual: { image: require("@/assets/images/words/meal/bowl.png") },
    },
    {
      id: "morning-breakfast-pour", english: "pour", russian: "наливать",
      visual: { image: require("@/assets/images/words/meal/pour.png") },
    },
    {
      id: "morning-breakfast-warm", english: "warm", russian: "тёплый",
      visual: { image: require("@/assets/images/words/bath/warm.png") },
    },
  ],
} satisfies TopicWords<"morning">;
