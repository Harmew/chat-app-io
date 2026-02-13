import React from "react";

// Constants
import { StyleSheet } from "react-native";

// Lottie Animations
import LottieView from "lottie-react-native";

// Expo Image

// Expo Router
import { useRouter } from "expo-router";

// Reanimated
import Animated, { FadeIn } from "react-native-reanimated";

// Utils
import { scale } from "@/utils/styling";

export default function Index() {
  const router = useRouter();

  React.useEffect(() => {
    const splashScreenTimer = setTimeout(() => {
      router.replace("/(auth)/welcome");
    }, 2000);

    return () => clearTimeout(splashScreenTimer);
  }, [router]);

  return (
    <Animated.View entering={FadeIn.duration(800)} style={styles.container}>
      <LottieView autoPlay loop style={styles.animation} source={require("@/assets/lotties/paper-airplane.json")} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  animation: {
    width: scale(250),
    aspectRatio: 1,
  },
});
