import { Image } from "expo-image";
import { StyleSheet, useWindowDimensions } from "react-native";
import type { Activity } from "../model/activity.types";

export const ACTIVITY_TABLET_WIDTH = 600;

export function ActivityCover({ image }: Pick<Activity, "image">) {
  const { width } = useWindowDimensions();

  return (
    <Image
      source={width < ACTIVITY_TABLET_WIDTH ? image.mobile : image.wide}
      style={styles.cover}
      contentFit="contain"
      accessible={false}
      alt=""
    />
  );
}

const styles = StyleSheet.create({
  cover: { width: "100%", aspectRatio: 3 / 2 },
});
