import { useTranslation } from "react-i18next";

import { ACTIVITY_TABLET_WIDTH } from "@/entities/activity";
import { useSettingsStore } from "@/entities/settings";
import { AgeFilterSelector, getVisibleActivities } from "@/features/filter-by-age";
import { StyledText } from "@/shared/ui";
import { useRouter } from "expo-router";
import { FlatList, StyleSheet, useWindowDimensions } from "react-native";
import { ActivityCard } from "./ActivityCard";

export function HomeActivities() {
  const { t } = useTranslation("activities");
  const router = useRouter();
  const ageFilter = useSettingsStore((state) => state.ageFilter);
  const setAgeFilter = useSettingsStore((state) => state.setAgeFilter);
  const activities = getVisibleActivities(ageFilter);
  const { width } = useWindowDimensions();
  const columns = width < ACTIVITY_TABLET_WIDTH ? 1 : 2;
  return (
    <>
      <StyledText variant="headlineLg">{t("sectionTitle")}</StyledText>
      <AgeFilterSelector value={ageFilter} onSelect={setAgeFilter} />
      <FlatList
        key={columns}
        data={activities}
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
