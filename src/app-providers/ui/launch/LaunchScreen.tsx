import { useEffect, useState } from "react";
import { Animated, Easing, StyleSheet, useAnimatedValue } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { COLORS } from "@/shared/theme";
import { LaunchBrand, type MarkResult } from "./LaunchBrand";
import { launchMotion, type LaunchScreenProps } from "./launch-motion";

export function LaunchScreen({ ready, onFinish }: LaunchScreenProps) {
  const reduced = useReducedMotion();
  const reveal = useAnimatedValue(0);
  const pulse = useAnimatedValue(1);
  const opacity = useAnimatedValue(1);
  const [entered, setEntered] = useState(false);
  const [mark, setMark] = useState<MarkResult | "pending">("pending");

  useEffect(() => {
    if (mark !== "loaded") return;
    if (reduced) {
      reveal.setValue(1);
      setEntered(true);
      return;
    }
    const intro = Animated.timing(reveal, {
      toValue: 1, duration: launchMotion.entrance,
      easing: Easing.out(Easing.cubic), useNativeDriver: true,
    });
    intro.start(({ finished }) => { if (finished) setEntered(true); });
    return () => intro.stop();
  }, [reduced, mark, reveal]);

  useEffect(() => {
    if (!entered || reduced || ready) return;
    const step = (toValue: number) => Animated.timing(pulse, {
      toValue, duration: launchMotion.pulseHalf, easing: Easing.inOut(Easing.sin),
      useNativeDriver: true, isInteraction: false,
    });
    const breathing = Animated.loop(Animated.sequence([step(launchMotion.pulseScale), step(1)]));
    breathing.start();
    return () => breathing.stop();
  }, [entered, reduced, ready, pulse]);

  useEffect(() => {
    if (!ready) return;
    if (mark === "failed") { onFinish(); return; }
    if (!entered) return;
    if (reduced) { onFinish(); return; }
    const exit = Animated.timing(opacity, {
      toValue: 0, duration: launchMotion.exit, easing: Easing.inOut(Easing.ease), useNativeDriver: true,
    });
    exit.start(({ finished }) => { if (finished) onFinish(); });
    return () => exit.stop();
  }, [ready, entered, mark, reduced, opacity, onFinish]);

  return (
    <Animated.View testID="launch-screen" accessibilityViewIsModal style={[styles.screen, { opacity }]}>
      <Animated.View testID="launch-brand" style={{
        opacity: reveal,
        transform: [{ scale: pulse }],
      }}>
        <LaunchBrand onMarkResult={setMark} />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: {
    ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center",
    backgroundColor: COLORS.light.background,
  },
});
