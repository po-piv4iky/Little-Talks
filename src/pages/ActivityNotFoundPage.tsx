import { Card, StyledText } from "@/shared/ui";
import { PageLayout } from "@/widgets/page-layout";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

export function ActivityNotFoundPage() {
  const router = useRouter();
  const { t } = useTranslation("activities");
  const homeLabel = t("notFound.goHome");

  return (
    <PageLayout>
      <StyledText variant="headlineMd" accessibilityRole="header">
        {t("notFound.title")}
      </StyledText>
      <StyledText color="secondary">{t("notFound.description")}</StyledText>
      <Card
        border="accent"
        accessibilityRole="button"
        accessibilityLabel={homeLabel}
        onPress={() => router.replace("/")}
      >
        <StyledText variant="titleMd">{homeLabel}</StyledText>
      </Card>
    </PageLayout>
  );
}
