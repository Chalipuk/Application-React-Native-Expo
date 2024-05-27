import { Image, StyleSheet, Platform, View, Text, FlatList } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import ThemedCard from "@/components/ThemedCard";
import ThemedSliderBox from "@/components/ThemedSliderBox";
import ThemedCardList from "@/components/ThemedCardList";

const DATA = [
  {
    id: "1",
    title: "First Item",
    subtitle: "This is the first item",
    imageUrl: "https://via.placeholder.com/50",
  },
  {
    id: "2",
    title: "Second Item",
    subtitle: "This is the second item",
    imageUrl: "https://via.placeholder.com/50",
  },
  {
    id: "3",
    title: "Three Item",
    subtitle: "This is the second item",
    imageUrl: "https://via.placeholder.com/50",
  },
  // Add more items as needed
];

export default function HomeScreen() {
  const renderItem = ({ item }: any) => (
    <ThemedCardList
      title={item.title}
      subtitle={item.subtitle}
      imageUrl={item.imageUrl}
      onPress={() => console.log(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      {/* <ThemedCard/> */}
      <View style={{ marginLeft: 10, marginTop: 10 }}>
        <ThemedText lightColor="#3b444b">สวัดดี React Native</ThemedText>
      </View>
      <View>
        <ThemedCard
          image="https://plus.unsplash.com/premium_photo-1685086785636-2a1a0e5b591f?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          title="React Native with Expro"
          description="This is a description of the React Native with Expro."
        />
      </View>
      <View>
        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={(item: any) => item.id}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c2dee7",
    // alignItems: "center",
    // justifyContent: "center",
  },
});
