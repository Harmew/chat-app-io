import React from "react";

// React Native
import { Text, type TextProps, type TextStyle } from "react-native";

// Constants
import { colors } from "@/constants/theme";

// Utils
import { verticalScale } from "@/utils/styling";

type TypographyProps = React.PropsWithChildren<{
  fontSize?: number;
  color?: keyof typeof colors;
  fontWeight?: TextStyle["fontWeight"];
  style?: TextStyle;
  textProps?: TextProps;
}>;

export const Typography: React.FC<TypographyProps> = ({
  fontSize = 16,
  color = "text",
  fontWeight = "400",
  children,
  style,
  textProps,
}) => {
  const textStyle: TextStyle = {
    fontSize: verticalScale(fontSize),
    fontWeight,
    color: colors[color],
  };

  return (
    <Text style={[textStyle, style]} {...textProps}>
      {children}
    </Text>
  );
};
