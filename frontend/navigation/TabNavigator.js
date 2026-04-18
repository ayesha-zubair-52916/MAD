import React, { useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import EditProfile from "../screens/EditProfile";
import CoursesScreen from "../screens/CoursesScreen";
import SettingsScreen from "../screens/SettingsScreen";
import { AppContext } from "../context/AppContext";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const { theme } = useContext(AppContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#4A90E2",
        tabBarStyle: {
          backgroundColor: theme === "dark" ? "#1E1E1E" : "#fff",
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: "home",
            Edit: "create",
            Courses: "book",
            Settings: "settings",
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Edit" component={EditProfile} />
      <Tab.Screen name="Courses" component={CoursesScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}