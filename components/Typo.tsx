import { colors } from "@/constants/theme";
import { TypoProps } from "@/types";
import { useFonts } from "expo-font";
import React from "react";
import { Text } from "react-native";
import { verticalScale } from "react-native-size-matters";

const Typo = ({
  size,
  color = colors.text,
  fontWeight = "400",
  children,
  style,
  textProps,
}: TypoProps) => {
  const [fontsLoaded] = useFonts({
    "Inter-Regular": require("../assets/fonts/Inter_24pt-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  const textStyle = {
    fontSize: size ? verticalScale(size) : verticalScale(18),
    fontWeight,
    color,
    fontFamily: "Inter-Regular",
  };
  return (
    <Text style={[textStyle, style]} {...textProps}>
      {children}
    </Text>
  );
};

export default Typo;
