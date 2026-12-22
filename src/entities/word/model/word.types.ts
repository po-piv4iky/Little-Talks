import type { ActivityId, ActivityTopic } from "@/entities/activity";
import type { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import type { ImageSourcePropType } from "react-native";

export type Word = {
  id: string;
  english: string;
  russian: string;
  phraseIds?: readonly string[];
  visual:
    | { image: ImageSourcePropType }
    | { icon: ComponentProps<typeof Ionicons>["name"] };
};

export type TopicWords<A extends ActivityId> = Readonly<
  Record<Extract<ActivityTopic, { activityId: A }>["id"], readonly [Word, ...Word[]]>
>;
