import type { TopicWords } from "../model/word.types";

export const PLAY_WORDS_BY_TOPIC = {
  "play-blocks": [
    {
      id: "play-block", english: "a block", russian: "кубик",
      visual: { image: require("@/assets/images/words/play/block.png") },
    },
    {
      id: "play-tower", english: "a tower", russian: "башня",
      visual: { image: require("@/assets/images/words/play/tower.png") },
    },
    {
      id: "play-stack", english: "stack", russian: "ставить друг на друга",
      visual: { image: require("@/assets/images/words/play/stack.png") },
    },
    {
      id: "play-tall", english: "tall", russian: "высокий",
      visual: { image: require("@/assets/images/words/play/tall.png") },
    },
    {
      id: "play-build", english: "build", russian: "строить",
      visual: { image: require("@/assets/images/words/shared/build.png") },
    },
    {
      id: "play-house", english: "a house", russian: "дом",
      visual: { image: require("@/assets/images/words/shared/house.png") },
    },
    {
      id: "play-train", english: "a train", russian: "поезд",
      visual: { image: require("@/assets/images/words/play/toy.png") },
    },
    {
      id: "play-door", english: "a door", russian: "дверь",
      visual: { image: require("@/assets/images/words/shared/door.png") },
    },
    {
      id: "play-under", english: "under", russian: "под",
      visual: { image: require("@/assets/images/words/shared/under.png") },
    },
    {
      id: "play-garage", english: "a garage", russian: "гараж",
      visual: { image: require("@/assets/images/words/shared/garage.png") },
    },
  ],
  "play-ball": [
    {
      id: "play-ball", english: "a ball", russian: "мяч",
      phraseIds: ["play-8"],
      visual: { image: require("@/assets/images/words/play/ball.png") },
    },
    {
      id: "play-roll", english: "roll", russian: "катить",
      phraseIds: ["play-8"],
      visual: { image: require("@/assets/images/words/play/roll.png") },
    },
    {
      id: "play-catch", english: "catch", russian: "ловить",
      phraseIds: ["play-8"],
      visual: { image: require("@/assets/images/words/play/catch.png") },
    },
    {
      id: "play-turn", english: "a turn", russian: "очередь в игре",
      visual: { image: require("@/assets/images/words/play/turn.png") },
    },
    {
      id: "play-kick", english: "kick", russian: "пинать",
      visual: { image: require("@/assets/images/words/shared/kick.png") },
    },
    {
      id: "play-bounce", english: "bounce", russian: "ударять мячом об пол",
      visual: { image: require("@/assets/images/words/shared/bounce.png") },
    },
    {
      id: "play-throw", english: "throw", russian: "бросать",
      visual: { image: require("@/assets/images/words/shared/throw.png") },
    },
    {
      id: "play-basket", english: "a basket", russian: "корзина",
      visual: { image: require("@/assets/images/words/shared/basket.png") },
    },
    {
      id: "play-pass", english: "pass", russian: "передавать",
      visual: { image: require("@/assets/images/words/play/turn.png") },
    },
    {
      id: "play-aim", english: "aim", russian: "целиться",
      visual: { image: require("@/assets/images/words/shared/aim.png") },
    },
  ],
  "play-park": [
    {
      id: "play-park", english: "a park", russian: "парк",
      visual: { image: require("@/assets/images/words/play/park.png") },
    },
    {
      id: "play-slide", english: "a slide", russian: "горка",
      visual: { image: require("@/assets/images/words/play/slide.png") },
    },
    {
      id: "play-swing", english: "a swing", russian: "качели",
      visual: { image: require("@/assets/images/words/play/swing.png") },
    },
    {
      id: "play-again", english: "again", russian: "ещё раз",
      visual: { image: require("@/assets/images/words/play/again.png") },
    },
    {
      id: "play-sand", english: "sand", russian: "песок",
      visual: { image: require("@/assets/images/words/shared/sand.png") },
    },
    {
      id: "play-paw-prints", english: "paw prints", russian: "следы лап",
      visual: { image: require("@/assets/images/words/shared/paw-prints.png") },
    },
    {
      id: "play-leaf", english: "a leaf", russian: "листочек",
      visual: { image: require("@/assets/images/words/shared/leaf.png") },
    },
    {
      id: "play-flower", english: "a flower", russian: "цветок",
      visual: { image: require("@/assets/images/words/shared/flower.png") },
    },
    {
      id: "play-climb", english: "climb", russian: "карабкаться",
      visual: { image: require("@/assets/images/words/shared/climb.png") },
    },
    {
      id: "play-wait", english: "wait", russian: "ждать",
      visual: { image: require("@/assets/images/words/shared/wait.png") },
    },
  ],
  "play-tidying": [
    {
      id: "play-toy", english: "a toy", russian: "игрушка",
      visual: { image: require("@/assets/images/words/play/toy.png") },
    },
    {
      id: "play-box", english: "a box", russian: "коробка",
      visual: { image: require("@/assets/images/words/play/box.png") },
    },
    {
      id: "play-put-away", english: "put away", russian: "убирать на место",
      visual: { image: require("@/assets/images/words/play/put-away.png") },
    },
    {
      id: "play-inside", english: "inside", russian: "внутри",
      visual: { image: require("@/assets/images/words/play/inside.png") },
    },
    {
      id: "play-pick-up", english: "pick up", russian: "поднимать",
      visual: { image: require("@/assets/images/words/shared/pick-up.png") },
    },
    {
      id: "play-bus", english: "a bus", russian: "автобус",
      visual: { image: require("@/assets/images/words/shared/bus.png") },
    },
    {
      id: "play-puzzle", english: "a puzzle", russian: "пазл",
      visual: { image: require("@/assets/images/words/shared/puzzle.png") },
    },
    {
      id: "play-shelf", english: "a shelf", russian: "полка",
      visual: { image: require("@/assets/images/words/shared/shelf.png") },
    },
    {
      id: "play-books", english: "books", russian: "книги",
      visual: { image: require("@/assets/images/words/bedtime/book.png") },
    },
    {
      id: "play-floor", english: "the floor", russian: "пол",
      visual: { image: require("@/assets/images/words/shared/floor.png") },
    },
  ],
} satisfies TopicWords<"play">;
