import { StyleSheet, View, FlatList } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import ThemedCard from "@/components/ThemedCard";
import ThemedCardList from "@/components/ThemedCardList";
import { useTheme } from '../../../components/ThemeContext';

const DATA = [
  { id: "1", title: "First Item",  subtitle: "This is the first item",  imageUrl: "https://via.placeholder.com/50" },
  { id: "2", title: "Second Item", subtitle: "This is the second item", imageUrl: "https://via.placeholder.com/50" },
  { id: "3", title: "Three Item",  subtitle: "This is the third item",  imageUrl: "https://via.placeholder.com/50" },
];

export default function HomeScreen() {
  const { C } = useTheme();

  const renderItem = ({ item }: any) => (
    <ThemedCardList
      title={item.title}
      subtitle={item.subtitle}
      imageUrl={item.imageUrl}
      onPress={() => console.log(item.id)}
    />
  );

  return (
    <View style={[styles.container, { backgroundColor: C.bg }]}>
      {/* <View style={{ marginLeft: 10, marginTop: 10 }}>
        <ThemedText lightColor="#3b444b">Welcome to React Native</ThemedText>
      </View> */}
      <ThemedCard
        image="https://plus.unsplash.com/premium_photo-1685086785636-2a1a0e5b591f?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        title="React Native with Expo"
        description="This is a description of the React Native with Expo."
      />
      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});