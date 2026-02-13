import React from "react";

// React Native
import { StyleSheet, View } from "react-native";

// Expo Router
import { useRouter } from "expo-router";

// Expo Image
import { Image } from "expo-image";

// Reanimated
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

// Layout
import { ScreenWrapper } from "@/components/layout/screen-wrapper";

// UI
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

// Safe Area Context
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Constants
import { colors, spacingX } from "@/constants/theme";

// Utils
import { verticalScale } from "@/utils/styling";

// Libs
import { Haptics } from "@/lib";

const AnimatedImage = Animated.createAnimatedComponent(Image);

export default function WelcomeScreen() {
  const { bottom: paddingBottom } = useSafeAreaInsets();
  const router = useRouter();

  const translateY = useSharedValue<number>(0);

  React.useEffect(() => {
    translateY.value = withRepeat(
      withTiming(-10, {
        duration: 2000,
        easing: Easing.inOut(Easing.sin),
      }),
      -1, // infinito
      true, // reverse (vai e volta)
    );
  }, [translateY]);

  const floatingStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const handleGetStarted = () => {
    Haptics.hapticButtonPress();
    router.push("/sign-up");
  };

  return (
    <ScreenWrapper showPattern opacity={0.5}>
      <View style={[styles.container, { paddingBottom }]}>
        <View style={styles.content}>
          <Typography fontSize={42} color="white" fontWeight={"900"} style={{ textAlign: "center" }}>
            Bubbly
          </Typography>

          <AnimatedImage
            entering={FadeIn.duration(700).springify()}
            source={require("@/assets/images/welcome.png")}
            style={[styles.image, floatingStyle]}
            contentFit="contain"
          />

          <View>
            <Typography fontSize={32} color="white" fontWeight={"800"}>
              Se mantenha conectado
            </Typography>
            <Typography fontSize={32} color="white" fontWeight={"800"}>
              com seus amigos
            </Typography>
            <Typography fontSize={32} color="white" fontWeight={"800"}>
              e família
            </Typography>
          </View>
        </View>

        <Button style={{ backgroundColor: colors.white }} onPress={handleGetStarted}>
          <Typography fontSize={18} fontWeight="600">
            Vamos começar
          </Typography>
        </Button>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacingX._20,
  },
  content: {
    flexGrow: 1,
    justifyContent: "space-around",
  },
  image: {
    height: verticalScale(300),
    aspectRatio: 1,
    alignSelf: "center",
  },
});
