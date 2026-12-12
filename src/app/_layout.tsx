import { AppBootstrap, RootNavigator } from "@/app-providers";
import * as SplashScreen from "expo-splash-screen";
import { Platform, StatusBar } from "react-native";

let splashHidden = false;
if (Platform.OS !== "web") {
  void SplashScreen.preventAutoHideAsync().catch((error: unknown) => {
    console.warn("Could not hold the native splash screen", error);
  });
}

function hideSplash() {
  if (Platform.OS === "web" || splashHidden) return;
  try {
    SplashScreen.hide();
    splashHidden = true;
  } catch (error) {
    console.warn("Could not hide the native splash screen", error);
  }
}

export default function RootLayout() {
  return (
    <AppBootstrap onLayout={hideSplash}>
      <StatusBar barStyle="light-content" />
      <RootNavigator />
    </AppBootstrap>
  );
}
