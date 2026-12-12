import { useTranslation } from "react-i18next";

import { ACTIVITIES, ACTIVITY_TABLET_WIDTH } from "@/entities/activity";
import { StyledText } from "@/shared/ui";
import { useRouter } from "expo-router";
import { FlatList, StyleSheet, useWindowDimensions } from "react-native";
import { ActivityCard } from "./ActivityCard";

export function HomeActivities() {
  const { t } = useTranslation("activities");
  const router = useRouter();
  const { width } = useWindowDimensions();
  const columns = width < ACTIVITY_TABLET_WIDTH ? 1 : 2;
  return (
    <>
      <StyledText variant="headlineLg">{t("sectionTitle")}</StyledText>
      <FlatList
        key={columns}
        data={ACTIVITIES}
        keyExtractor={(item) => item.id}
        numColumns={columns}
        columnWrapperStyle={columns > 1 ? styles.row : undefined}
        contentContainerStyle={styles.content}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <ActivityCard
            activity={item}
            onPress={() => router.push(`/activity/${item.id}`)}
          />
        )}
      />
    </>
  );
}
const styles = StyleSheet.create({
  content: {
    paddingBottom: 24,
    gap: 12,
  },
  row: {
    gap: 12,
  },
  item: {
    flex: 1,
  },
});
