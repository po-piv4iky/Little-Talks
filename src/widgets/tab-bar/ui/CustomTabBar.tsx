import { BottomTabBarHeightCallbackContext, type BottomTabBarProps } from "expo-router/js-tabs";
import { useContext } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";

import { useAppTheme } from "@/shared/theme";

import { tabsMap, type TabName } from "../config/tabs.config";
import { TabBarGlass } from "./TabBarGlass";
import { TabItem } from "./TabItem";

export function CustomTabBar({
  state,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const { colors } = useAppTheme();
  const { width } = useWindowDimensions();
  const compact = width < 800;
  const reportHeight = useContext(BottomTabBarHeightCallbackContext);

  return (
    <View
      pointerEvents="box-none"
      onLayout={({ nativeEvent }) => reportHeight?.(nativeEvent.layout.height)}
      style={[
        styles.dock,
        compact && {
          paddingLeft: insets.left + 12,
          paddingRight: insets.right + 12,
          paddingBottom: Math.max(insets.bottom, 10),
        },
      ]}
    >
      <View
        role="tablist"
        style={[
          styles.panel,
          { borderColor: colors.border },
          compact ? styles.capsule : [
            styles.wide,
            {
              paddingLeft: insets.left + 12,
              paddingRight: insets.right + 12,
              paddingBottom: Math.max(insets.bottom, 8),
            },
          ],
        ]}
      >
        <TabBarGlass borderRadius={compact ? styles.capsule.borderRadius : 0} />
        {state.routes.map((route, index) => {
          const tab = tabsMap[route.name as TabName];

          if (!tab) return null;

          const focused = state.index === index;

          const onPress = () => {
            const event = emitter.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!focused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          return (
            <TabItem
              key={route.key}
              tab={tab}
              compact={compact}
              focused={focused}
              onPress={onPress}
              onLongPress={onLongPress}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dock: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  panel: {
    width: "100%",
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
  },
  capsule: {
    maxWidth: 360,
    borderRadius: 40,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 4,
  },
  wide: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 8,
  },
});
