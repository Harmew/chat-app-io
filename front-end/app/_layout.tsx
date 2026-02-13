import React from "react";

// React Native Gesture Handler
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Keyboard Controller
import { KeyboardProvider } from "react-native-keyboard-controller";

// Expo System UI
import * as SystemUI from "expo-system-ui";

// Expo Router
import { Stack } from "expo-router";

// Constants
import { colors } from "@/constants/theme";

function RootLayout() {
  React.useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.neutral900);
  }, []);

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.neutral900 },
        }}
      >
        {/* <Stack.Protected guard={!user}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(modals)" options={{ presentation: "modal" }} />
      </Stack.Protected> */}
      </Stack>
    </>
  );
}

export default function Providers() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <RootLayout />
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
