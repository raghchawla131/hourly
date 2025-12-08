import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Platform } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarItemStyle: {
          flex: 1,
          justifyContent: "center", // vertical centering
          alignItems: "center",     // horizontal centering
        },
        headerShown: false,
        tabBarActiveTintColor: "#00FF85", // Electric Lime
        tabBarInactiveTintColor: "#888888", // Soft Gray
        tabBarStyle: {
          position: "absolute", // make it float
          bottom: 10,           // distance from bottom
          left: 16,
          right: 16,
          height: 50,
          borderRadius: 20,     // rounded edges
          backgroundColor: "#1A1A1A",
          borderTopWidth: 0,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 5 },
          shadowRadius: 10,
          elevation: 5,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          marginBottom: 0,
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
          title: "Home",
        }}
      />
      <Tabs.Screen
        name="Stats"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
          title: "Stats",
        }}
      />
      <Tabs.Screen
        name="Profile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={20} color={color} />
          ),
          title: "Profile",
        }}
      />
    </Tabs>
  );
}
