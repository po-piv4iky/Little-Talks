import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";

export type ActivityId =
  | "morning"
  | "bath"
  | "body"
  | "play"
  | "meal"
  | "home"
  | "mirror"
  | "family"
  | "table"
  | "talk"
  | "bedtime";

export type Activity = {
  id: ActivityId;
  title: string;
  description: string;
  duration: number;
  image: { mobile: number; wide: number };
  icon: ComponentProps<typeof Ionicons>["name"];
};
