import { AGE_GROUP_IDS, type AgeFilter } from "@/entities/activity";
import { useAppTheme } from "@/shared/theme";
import { Card, IconButton, StyledIcon, StyledText } from "@/shared/ui";
import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetHandle,
  type BottomSheetHandleProps,
  BottomSheetModal,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BackHandler, Platform, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getVisibleActivities } from "../model/get-visible-activities";

interface AgeFilterSelectorProps {
  value: AgeFilter;
  onSelect: (value: AgeFilter) => void;
}

const options: readonly AgeFilter[] = [
  "all",
  ...AGE_GROUP_IDS.filter((id) => getVisibleActivities(id).length > 0),
];

function Backdrop(props: BottomSheetBackdropProps) {
  const { t } = useTranslation("activities");
  return (
    <BottomSheetBackdrop
      {...props}
      appearsOnIndex={0}
      disappearsOnIndex={-1}
      pressBehavior="close"
      accessibilityLabel={t("ageFilter.close")}
      accessibilityHint={t("ageFilter.cancel")}
    />
  );
}

function Handle(props: BottomSheetHandleProps) {
  const { colors } = useAppTheme();
  return (
    <BottomSheetHandle
      {...props}
      accessible={false}
      accessibilityLabel={null}
      accessibilityHint={null}
      accessibilityRole={null}
      indicatorStyle={{ backgroundColor: colors.textMuted }}
    />
  );
}

export function AgeFilterSelector({ value, onSelect }: AgeFilterSelectorProps) {
  const { t } = useTranslation("activities");
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const sheet = useRef<BottomSheetModal>(null);
  const panel = useRef<ComponentRef<typeof View>>(null);
  const [expanded, setExpanded] = useState(false);
  const label = t("ageFilter.label");
  const selectedLabel = t(`ageFilter.${value}`);

  useEffect(() => {
    if (!expanded) return;
    if (Platform.OS === "android") {
      const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
        sheet.current?.dismiss();
        return true;
      });
      return () => subscription.remove();
    }
    if (Platform.OS === "web") {
      const trigger = document.activeElement;
      function onKeyDown(event: KeyboardEvent) {
        if (event.key === "Escape") {
          sheet.current?.dismiss();
          return;
        }
        const container = panel.current;
        if (!(container instanceof HTMLElement)) return;
        const focused = document.activeElement;
        if (
          event.key === " " &&
          focused instanceof HTMLElement &&
          container.contains(focused) &&
          focused.getAttribute("role") === "radio"
        ) {
          event.preventDefault();
          focused.click();
        }
        if (event.key !== "Tab") return;
        const controls = container.querySelectorAll<HTMLElement>('[tabindex="0"]');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (focused === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      }
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("keydown", onKeyDown);
        if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
      };
    }
  }, [expanded]);

  function select(option: AgeFilter) {
    if (option !== value) onSelect(option);
    sheet.current?.dismiss();
  }

  return (
    <>
      <Card
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${selectedLabel}`}
        accessibilityState={{ expanded }}
        aria-expanded={expanded}
        onPress={() => {
          setExpanded(true);
          sheet.current?.present();
        }}
        style={styles.row}
        radius="md"
      >
        <StyledIcon name="options-outline" size={20} />
        <StyledText style={styles.label}>{label}</StyledText>
        <StyledText style={styles.value}>{selectedLabel}</StyledText>
        <StyledIcon name="chevron-down" size="small" color={colors.textPrimary} />
      </Card>

      <BottomSheetModal
        ref={sheet}
        accessible={false}
        accessibilityRole={null}
        accessibilityLabel={null}
        backdropComponent={Backdrop}
        handleComponent={Handle}
        enablePanDownToClose
        topInset={insets.top}
        backgroundStyle={{ backgroundColor: colors.surface }}
        onChange={(index) => {
          if (index >= 0 && Platform.OS === "web" && panel.current instanceof HTMLElement) {
            panel.current.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
          }
        }}
        onDismiss={() => setExpanded(false)}
      >
        <BottomSheetScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(insets.bottom, 20) },
          ]}
        >
          <View
            ref={panel}
            accessibilityViewIsModal
            onAccessibilityEscape={() => sheet.current?.dismiss()}
          >
            <View style={styles.row}>
              <StyledText accessibilityRole="header" variant="headlineMd" style={styles.label}>
                {t("ageFilter.title")}
              </StyledText>
              <IconButton
                icon="close"
                accessibilityLabel={t("ageFilter.close")}
                onPress={() => sheet.current?.dismiss()}
              />
            </View>
            <View
              accessibilityRole="radiogroup"
              accessibilityLabel={label}
              style={styles.options}
            >
              {options.map((option) => {
                const checked = option === value;
                const text = t(`ageFilter.${option}`);
                return (
                  <Pressable
                    key={option}
                    accessibilityRole="radio"
                    accessibilityLabel={text}
                    accessibilityState={{ checked }}
                    aria-checked={checked}
                    onPress={() => select(option)}
                    style={({ pressed }) => [
                      styles.row,
                      styles.option,
                      {
                        backgroundColor: checked
                          ? colors.badge.peach.background
                          : colors.surfaceSecondary,
                        borderColor: checked ? colors.primary : colors.border,
                        opacity: pressed ? 0.8 : 1,
                      },
                    ]}
                  >
                    <StyledText
                      style={[styles.label, checked && { color: colors.badge.peach.text }]}
                    >
                      {text}
                    </StyledText>
                    {checked && (
                      <StyledIcon name="checkmark-circle" size={22} color={colors.badge.peach.text} />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
        </BottomSheetScrollView>
      </BottomSheetModal>
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  label: { flex: 1 },
  value: { flexShrink: 1, textAlign: "right", fontWeight: "600" },
  content: { width: "100%", maxWidth: 800, alignSelf: "center", paddingHorizontal: 20 },
  options: { marginTop: 16, gap: 10 },
  option: {
    minHeight: 54,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
});
