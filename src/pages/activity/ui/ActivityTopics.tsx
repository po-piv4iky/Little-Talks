import type { ActivityTopic } from "@/entities/activity";
import { useAppTheme } from "@/shared/theme";
import { StyledText } from "@/shared/ui";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";

interface ActivityTopicsProps {
  topics: readonly ActivityTopic[];
  activeTopicId: ActivityTopic["id"];
  onSelect: (id: ActivityTopic["id"]) => void;
}

export function ActivityTopics({ topics, activeTopicId, onSelect }: ActivityTopicsProps) {
  const { t } = useTranslation("activities");
  const { colors } = useAppTheme();

  return (
    <View style={styles.topics}>
      {topics.map((topic) => {
        const selected = topic.id === activeTopicId;
        const label = t(topic.titleKey);
        return (
          <Pressable
            key={topic.id}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ selected }}
            onPress={() => onSelect(topic.id)}
            style={({ pressed }) => [
              styles.topic,
              {
                backgroundColor: selected ? colors.badge.peach.background : colors.surface,
                borderColor: selected ? colors.primary : colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <StyledText variant="bodySm">{label}</StyledText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  topics: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  topic: {
    maxWidth: "100%",
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 16,
  },
});
