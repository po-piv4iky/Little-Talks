import { useCallback, useEffect, useState, type PropsWithChildren } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { bootstrapApp } from "../model/bootstrap-app";
import { AppProviders } from "./AppProviders";
import { BootstrapError } from "./BootstrapError";
import { LaunchScreen } from "./launch/LaunchScreen";

export function AppBootstrap({ children, onLayout }: PropsWithChildren<{ onLayout: () => void }>) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [showLaunch, setShowLaunch] = useState(true);
  const [contentLaidOut, setContentLaidOut] = useState(false);
  const finishLaunch = useCallback(() => setShowLaunch(false), []);
  const contentLayout = useCallback(() => setContentLaidOut(true), []);

  useEffect(() => {
    let active = true;
    bootstrapApp().then(
      () => {
        if (active) setStatus("ready");
      },
      (error: unknown) => {
        if (!active) return;
        console.error("App bootstrap failed", error);
        setStatus("error");
      },
    );
    return () => {
      active = false;
    };
  }, [attempt]);

  function retry() {
    setStatus("loading");
    setAttempt((value) => value + 1);
  }

  return (
    <View style={styles.root} onLayout={onLayout}>
      {status === "error" && <BootstrapError onRetry={retry} />}
      {status === "ready" && (
        <View
          style={styles.root}
          aria-hidden={showLaunch}
          importantForAccessibility={showLaunch ? "no-hide-descendants" : "auto"}
          pointerEvents={showLaunch ? "none" : "auto"}
          {...(Platform.OS === "web" ? { inert: showLaunch } : {})}
        >
          <AppProviders onLayout={contentLayout}>{children}</AppProviders>
        </View>
      )}
      {showLaunch && status !== "error" && <LaunchScreen ready={contentLaidOut} onFinish={finishLaunch} />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
