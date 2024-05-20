import { Image, StyleSheet, Platform, View, Text } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import ThemedCard from "@/components/ThemedCard";
import ThemedSliderBox from "@/components/ThemedSliderBox";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* <ThemedCard/> */}
      <ThemedSliderBox/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#c2dee7",
    // alignItems: "center",
    // justifyContent: "center",
  }
});
