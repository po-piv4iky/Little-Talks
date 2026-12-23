import { useSettingsStore } from "@/entities/settings";
import { Card, StyledText } from "@/shared/ui";
import { useTranslation } from "react-i18next";

interface ActivityUnavailableProps {
  onGoHome: () => void;
}

export function ActivityUnavailable({ onGoHome }: ActivityUnavailableProps) {
  const { t } = useTranslation("activities");
  const setAgeFilter = useSettingsStore((state) => state.setAgeFilter);
  const showAll = t("unavailable.showAll");
  const goHome = t("notFound.goHome");

  return (
    <>
      <StyledText variant="titleMd" accessibilityRole="header">
        {t("unavailable.title")}
      </StyledText>
      <StyledText>{t("unavailable.description")}</StyledText>
      <Card
        accessibilityRole="button"
        accessibilityLabel={showAll}
        border="accent"
        onPress={() => setAgeFilter("all")}
      >
        <StyledText variant="titleMd">{showAll}</StyledText>
      </Card>
      <Card accessibilityRole="button" accessibilityLabel={goHome} onPress={onGoHome}>
        <StyledText>{goHome}</StyledText>
      </Card>
    </>
  );
}
