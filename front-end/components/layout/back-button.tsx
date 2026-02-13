import React from "react";

// React Native
import { TouchableOpacity, type ViewStyle } from "react-native";

// Expo Router
import { useRouter } from "expo-router";

// Expo Icons
import { MaterialIcons } from "@expo/vector-icons";

// Constants
import { colors } from "@/constants/theme";

// Libs
import { Haptics } from "@/lib";

// Utils
import { verticalScale } from "@/utils/styling";

type BackButtonProps = {
  style?: ViewStyle;
  iconSize?: number;
  color?: keyof typeof colors;
};

export const BackButton: React.FC<BackButtonProps> = ({ style, iconSize = 30, color = "white" }) => {
  const router = useRouter();

  const handlePress = async () => {
    Haptics.hapticButtonPress();
    router.back();
  };

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={handlePress} style={style}>
      <MaterialIcons name="keyboard-arrow-left" size={verticalScale(iconSize)} color={colors[color]} />
    </TouchableOpacity>
  );
};
