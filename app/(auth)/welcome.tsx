import Typo from "@/components/Typo";
import { colors } from "@/constants/theme";
import React from "react";
import { Image, ImageBackground, StyleSheet, View } from "react-native";

const Welcome = () => {
  return (
    <View style={styles.mainContainer}>
      <ImageBackground
        source={require("../../assets/images/behindManBg.png")}
        resizeMode="cover"
        style={styles.bgImage}
      />

      <View style={styles.manContainer}>
        <Image
          source={require("../../assets/images/Man.png")}
          resizeMode="contain"
          style={styles.manImage}
        />
        <Image
          source={require("../../assets/images/Coint.png")}
          resizeMode="contain"
          style={styles.coint}
        />
        <Image
          source={require("../../assets/images/Donut.png")}
          resizeMode="contain"
          style={styles.donut}
        />
      </View>

      {/* Absolute positioned text - won't affect manContainer */}
      <View style={styles.textContent}>
        <Typo size={24} fontWeight={"900"} color={colors.primary}>
          Spend Smarter
        </Typo>
        <Typo size={24} fontWeight={"900"} color={colors.primary}>
          Save More
        </Typo>
      </View>
    </View>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    position: "relative",
    backgroundColor: colors.white,
  },
  bgImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "80%",
  },
  manContainer: {
    flex: 0.85, // Take full height
    justifyContent: "center",
    alignItems: "center",
  },
  manImage: {
    width: 400,
    height: 400,
  },
  coint: {
    position: "absolute",
    top: 160,
    left: 70,
    width: 100,
    height: 100,
  },
  donut: {
    position: "absolute",
    top: 208,
    right: 60,
  },
  textContent: {
    position: "absolute",
    bottom: 200, // Position from bottom
    left: 0,
    right: 0,
    alignItems: "center",
  },
});
