import React from "react";
import { ImageBackground, View, StyleSheet } from "react-native";
import Lista from "./Lista";

export default function App() {
  return (
    <ImageBackground
      source={require("./imagens/margaridas.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Lista />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(255, 253, 231, 0.6)",
  },
});
