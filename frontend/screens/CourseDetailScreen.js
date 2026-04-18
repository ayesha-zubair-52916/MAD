

import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StatusBar } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppContext } from "../context/AppContext";
import { lightTheme, darkTheme, globalStyles } from "../styling/GlobalStyles";

export default function CourseDetailScreen({ route, navigation }) {
  const { course } = route.params;
  const { theme } = useContext(AppContext);
  const colors = theme === "dark" ? darkTheme : lightTheme;

  return (
    <View style={[globalStyles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === "dark" ? "light-content" : "dark-content"} />

      {/* Back Button */}
      <TouchableOpacity
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color={colors.text} />
        <Text style={{ color: colors.text, marginLeft: 5, fontSize: 18 }}>Back</Text>
      </TouchableOpacity>

      <Text style={[globalStyles.title, { color: colors.text }]}>{course.name}</Text>
      <Text style={{ color: colors.text, marginTop: 10 }}>⏰ Time: {course.time}</Text>

      <Text style={{ color: colors.text, marginTop: 20, fontWeight: "bold" }}>
        Description:
      </Text>
      <Text style={{ color: colors.text, marginTop: 5 }}>{course.description}</Text>
    </View>
  );
}