import React from "react";

// React Native
import { Platform, type ViewStyle } from "react-native";

// Expo StatusBar
import { StatusBar } from "expo-status-bar";

// React Native Safe Area Context
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Expo Image
import { ImageBackground } from "expo-image";

// Constants
import { colors, spacingX } from "@/constants/theme";

type ScreenWrapperProps = React.PropsWithChildren<{
  style?: ViewStyle;
  showPattern?: boolean;
  isModal?: boolean;
  opacity?: number;
}>;

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  style,
  showPattern = false,
  isModal = false,
  opacity = 1,
}) => {
  const { top } = useSafeAreaInsets();

  const paddingTop =
    // Caso seja android retorna sempre o valor de top basico
    Platform.OS === "android"
      ? top
      : // Se for iOS e Modal retorna apenas um padding top
        isModal
        ? spacingX._20
        : // Se for iOS e não for Modal retorna o valor de top
          top;

  return (
    <>
      <StatusBar style={isModal ? "dark" : "light"} backgroundColor={isModal ? colors.white : colors.neutral900} />
      <ImageBackground
        style={[
          {
            flex: 1,
            paddingTop,
            backgroundColor: isModal ? colors.white : colors.neutral900,
          },
          style,
        ]}
        imageStyle={{ opacity: showPattern ? opacity : 0 }}
        source={require("@/assets/images/background.png")}
      >
        {children}
      </ImageBackground>
    </>
  );
};
