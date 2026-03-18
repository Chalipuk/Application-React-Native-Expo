import { StyleSheet, View, Text } from 'react-native';
import { useTheme } from '@/components/ThemeContext';

export default function NotificationScreen() {
  const { C } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: C.bg }]}>
      <Text style={{ color: C.text }}>NotificationScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});