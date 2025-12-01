import Typo from "@/components/Typo";
import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";

const SplashScreen = () => {
  useEffect(() => {
    const unsub = setTimeout(() => {
      router.replace("/(auth)/welcome");
    }, 2000);
    return () => clearTimeout(unsub);
  }, []);

  const router = useRouter();
  const [fontsLoaded] = useFonts({
    "Inter-Bold": require("../assets/fonts/Inter_28pt-Bold.ttf"),
    "Inter-Regular": require("../assets/fonts/Inter_24pt-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <LinearGradient colors={["#69AEA9", "#3F8782"]} style={styles.gradient}>
      <View style={styles.container}>
        <Typo size={64} fontWeight="bold" style={styles.titleOwo}>
          ßonus
        </Typo>
        <Typo size={16} style={styles.titleTracker} fontWeight={"500"}>
          budget
        </Typo>
      </View>
    </LinearGradient>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  titleOwo: {
    fontFamily: "Inter-Bold",
    color: "white",
    letterSpacing: -1,
  },
  titleTracker: {
    fontFamily: "Inter-Regular",
    color: "white",
    letterSpacing: 4,
    marginTop: -20,
    marginLeft: 150,
  },
});
