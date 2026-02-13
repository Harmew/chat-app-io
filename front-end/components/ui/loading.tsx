import React from "react";

// React Native
import { ActivityIndicator, View, type ActivityIndicatorProps, type ViewStyle } from "react-native";

// Constants
import { colors } from "@/constants/theme";

type LoadingProps = ActivityIndicatorProps & {
  color?: keyof typeof colors;
};

export const Loading: React.FC<LoadingProps> = ({ size = "large", color = "primary", ...props }) => {
  const viewStyle: ViewStyle = {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <View style={viewStyle}>
      <ActivityIndicator size={size} color={colors[color]} {...props} />
    </View>
  );
};
