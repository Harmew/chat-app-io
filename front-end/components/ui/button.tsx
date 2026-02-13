import React from "react";

// React Native
import { TouchableOpacity, View, type TouchableOpacityProps, type ViewStyle } from "react-native";

// Constants
import { colors, radius } from "@/constants/theme";

// Utils
import { verticalScale } from "@/utils/styling";

// Components
import { Loading } from "./loading";

type ButtonProps = TouchableOpacityProps &
  React.PropsWithChildren<{
    style?: ViewStyle;
    onPress?: () => void;
    loading?: boolean;
  }>;

export const Button: React.FC<ButtonProps> = ({ onPress, loading = false, children, style, ...props }) => {
  const buttonStyle: ViewStyle = {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    borderCurve: "continuous",
    height: verticalScale(52),
    justifyContent: "center",
    alignItems: "center",
  };

  if (loading) {
    return (
      <View style={[buttonStyle, style, { backgroundColor: "transparent" }]}>
        <Loading />
      </View>
    );
  }

  return (
    <TouchableOpacity style={[buttonStyle, style]} onPress={onPress} {...props} disabled={loading} activeOpacity={0.9}>
      {children}
    </TouchableOpacity>
  );
};
