import { Activity } from "../model/activity.types";

export const ACTIVITIES: Activity[] = [
  {
    id: "morning",
    title: "morning.title",
    description: "morning.description",
    duration: 5,
    image: {
      mobile: require("@/assets/images/activities/mobile/morning.jpg"),
      wide: require("@/assets/images/activities/morning.jpg"),
    },
    icon: "sunny-outline",
  },
  {
    id: "bath",
    title: "activity.bath.title",
    description: "activity.bath.description",
    duration: 7,
    image: {
      mobile: require("@/assets/images/activities/mobile/bath.jpg"),
      wide: require("@/assets/images/activities/bath.jpg"),
    },
    icon: "water-outline",
  },
  {
    id: "body",
    title: "activity.body.title",
    description: "activity.body.description",
    duration: 5,
    image: {
      mobile: require("@/assets/images/activities/mobile/body.jpg"),
      wide: require("@/assets/images/activities/body.jpg"),
    },
    icon: "body-outline",
  },
  {
    id: "play",
    title: "activity.play.title",
    description: "activity.play.description",
    duration: 10,
    image: {
      mobile: require("@/assets/images/activities/mobile/play.jpg"),
      wide: require("@/assets/images/activities/play.jpg"),
    },
    icon: "game-controller-outline",
  },
  {
    id: "meal",
    title: "activity.meal.title",
    description: "activity.meal.description",
    duration: 7,
    image: {
      mobile: require("@/assets/images/activities/mobile/meal.jpg"),
      wide: require("@/assets/images/activities/meal.jpg"),
    },
    icon: "restaurant-outline",
  },
  {
    id: "bedtime",
    title: "bedtime.title",
    description: "bedtime.description",
    duration: 5,
    image: {
      mobile: require("@/assets/images/activities/mobile/bedtime.jpg"),
      wide: require("@/assets/images/activities/bedtime.jpg"),
    },
    icon: "moon-outline",
  },
  {
    id: "mirror",
    title: "mirror.title",
    description: "mirror.description",
    duration: 2,
    image: {
      mobile: require("@/assets/images/words/shared/mirror.png"),
      wide: require("@/assets/images/words/shared/mirror.png"),
    },
    icon: "happy-outline",
  },
];
