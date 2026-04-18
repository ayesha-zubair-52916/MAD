

import React, { useContext, useEffect } from "react";
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppContext } from "../context/AppContext";
import { lightTheme, darkTheme, globalStyles } from "../styling/GlobalStyles";

export default function SettingsScreen({ navigation }) {
  const { theme, setTheme, setUser } = useContext(AppContext);
  const colors = theme === "dark" ? darkTheme : lightTheme;

  useEffect(() => {
    const loadTheme = async () => {
      const saved = await AsyncStorage.getItem("theme");
      if (saved) setTheme(saved);
    };
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    await AsyncStorage.setItem("theme", newTheme);
  };

  const resetData = async () => {
    await AsyncStorage.clear();
    setUser(null);
    navigation.replace("Auth");
  };

  return (
    <View
      style={[
        globalStyles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <StatusBar barStyle="default" />

      <Text style={[globalStyles.title, { color: colors.text }]}>
        Settings
      </Text>

      <View
        style={[
          globalStyles.card,
          {
            backgroundColor: colors.card,
            flexDirection: "row",
            justifyContent: "space-between",
          },
        ]}
      >
        <Text style={{ color: colors.text }}>Dark Mode</Text>
        <Switch
          value={theme === "dark"}
          onValueChange={toggleTheme}
        />
      </View>

      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: "red" }]}
        onPress={() => {
          setUser(null);
          navigation.replace("Auth");
        }}
      >
        <Text style={globalStyles.buttonText}>Logout</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: "#333" }]}
        onPress={resetData}
      >
        <Text style={globalStyles.buttonText}>Reset Data</Text>
      </TouchableOpacity>
    </View>
  );
}