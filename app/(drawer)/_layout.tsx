import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { ThemeProvider } from "../../components/ThemeContext";

export default function DrawerLayout() {
  return (
    <ThemeProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Drawer
          screenOptions={{
            headerTintColor: "#a2c6eb",
          }}
        >
          <Drawer.Screen
            name="(tabs)"
            options={{ drawerLabel: "Home", title: "Home" }}
          />
          <Drawer.Screen
            name="settings"
            options={{ drawerLabel: "Settings", title: "Settings" }}
          />
          <Drawer.Screen
            name="profile"
            options={{ drawerLabel: "Profile", title: "Profile" }}
          />
        </Drawer>
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}