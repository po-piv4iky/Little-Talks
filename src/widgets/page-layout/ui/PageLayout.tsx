import { useAppTheme } from "@/shared/theme";
import { AppHeader } from "@/widgets/app-header";
import { BottomTabBarHeightContext } from "expo-router/js-tabs";
import { type ReactNode, useContext } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
  contentGap?: number;
}

export function PageLayout({
  children,
  title,
  contentGap = 16,
}: PageLayoutProps) {
  const { colors } = useAppTheme();
  const tabBarHeight = useContext(BottomTabBarHeightContext) ?? 0;
  return (
    <SafeAreaView
      edges={["left", "right", "top"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {title && (
        <View style={styles.column}>
          <AppHeader title={title} />
        </View>
      )}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.column,
          styles.content,
          { gap: contentGap, paddingBottom: 24 + tabBarHeight },
        ]}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  column: {
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
    paddingHorizontal: 20,
  },
  content: {
    flexGrow: 1,
    paddingTop: 12,
  },
});
