import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";
import { useTheme } from './ThemeContext';

interface CardProps {
  image?: string;
  title?: string;
  description?: string;
}

export default function ThemedCard({ image, title, description }: CardProps) {
  const { C } = useTheme();

  return (
    <View style={[s.container, { backgroundColor: C.card, borderColor: C.border }]}>
      {image && <Image source={{ uri: image }} style={s.image} />}
      <View style={s.content}>
        {title && <Text style={[s.title, { color: C.text }]}>{title}</Text>}
        {description && <Text style={[s.description, { color: C.sub }]}>{description}</Text>}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    borderRadius: 10,
    margin: 10,
    borderWidth: 1,
    elevation: 3,
    overflow: "hidden",
  },
  image:       { width: "100%", height: 150 },
  content:     { padding: 10 },
  title:       { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  description: { fontSize: 14 },
});