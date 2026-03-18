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




// import React from "react";
// import styled from "styled-components/native";

// interface Card {
//   image?: string;
//   title?: string;
//   description?: string;
// }

// const CardContainer = styled.View`
//   background-color: #fff;
//   border-radius: 10px;
//   padding: 15px;
//   margin: 10px;
//   box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
//   elevation: 5;
// `;

// const CardImage = styled.Image`
//   width: 100%;
//   height: 150px;
//   border-top-left-radius: 10px;
//   border-top-right-radius: 10px;
// `;

// const CardContent = styled.View`
//   padding: 10px;
// `;

// const CardTitle = styled.Text`
//   font-size: 18px;
//   font-weight: bold;
//   margin-bottom: 5px;
// `;

// const CardDescription = styled.Text`
//   font-size: 14px;
//   color: #666;
// `;

// const CardButton = styled.TouchableOpacity`
//   background-color: #007bff;
//   padding: 10px;
//   border-radius: 5px;
//   align-items: center;
//   margin-top: 10px;
// `;

// const ButtonText = styled.Text`
//   color: #fff;
//   font-size: 16px;
// `;

// const ThemedCard = ({ image, title, description }: Card) => {
//   return (
//     <CardContainer>
//       <CardImage source={{ uri: image }} />
//       <CardContent>
//         <CardTitle>{title}</CardTitle>
//         <CardDescription>{description}</CardDescription>
//         {/* <CardButton>
//           <ButtonText>Learn More</ButtonText>
//         </CardButton> */}
//       </CardContent>
//     </CardContainer>
//   );
// };

// export default ThemedCard;
