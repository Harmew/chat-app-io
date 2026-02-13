import React from "react";

// React Native
import { StyleSheet, TextInput, View, type TextInputProps, type TextStyle, type ViewStyle } from "react-native";

// Constants
import { colors, radius, spacingX } from "@/constants/theme";

// Utils
import { verticalScale } from "@/utils/styling";

type InputProps = TextInputProps & {
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  inputRef?: React.RefObject<TextInput | null>;
  error?: string;
};

export const Input: React.FC<InputProps> = ({ icon, containerStyle, inputStyle, inputRef, error, ...props }) => {
  const [isFocused, setIsFocused] = React.useState<boolean>(false);

  return (
    <View style={[styles.container, containerStyle, isFocused && styles.primary_border]}>
      {icon}
      <TextInput
        style={[styles.input, inputStyle]}
        ref={inputRef}
        placeholderTextColor={colors.neutral400}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: verticalScale(56),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.neutral200,
    borderRadius: radius._20,
    borderCurve: "continuous",
    backgroundColor: colors.neutral100,
    paddingHorizontal: spacingX._12,
    gap: spacingX._8,
  },
  input: {
    flex: 1,
    height: "100%",
    width: "100%",
    color: colors.text,
    fontSize: verticalScale(14),
  },
  primary_border: {
    borderColor: colors.primary,
  },
});
