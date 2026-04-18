

import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StatusBar } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppContext } from "../context/AppContext";
import { lightTheme, darkTheme, globalStyles } from "../styling/GlobalStyles";

// Basic course data
const courses = [
  { name: "Artificial Intelligence", time: "9 AM", icon: "hardware-chip" },
  { name: "Database Systems", time: "11 AM", icon: "server" },
  { name: "Operating Systems", time: "1 PM", icon: "desktop" },
  { name: "Computer Networks", time: "2 PM", icon: "wifi" },
  { name: "Cyber Security", time: "3 PM", icon: "shield-checkmark" },
  { name: "Software Engineering", time: "4 PM", icon: "code-slash" },
  { name: "Web Development", time: "5 PM", icon: "globe" },
];

// Function to get course description
const getDescription = (courseName) => {
  switch (courseName) {
    case "Artificial Intelligence":
      return "Learn how machines simulate human intelligence and decision making.";
    case "Database Systems":
      return "Learn SQL, relational databases, and data management techniques.";
    case "Operating Systems":
      return "Understand process management, memory, and system operations.";
    case "Computer Networks":
      return "Study how data is transferred across networks and the internet.";
    case "Cyber Security":
      return "Learn how to protect systems from cyber attacks and threats.";
    case "Software Engineering":
      return "Learn software development lifecycle, design, and testing.";
    case "Web Development":
      return "Learn HTML, CSS, JavaScript, and React for building websites.";
    default:
      return "Course information not available.";
  }
};

export default function CoursesScreen({ navigation }) {
  const { theme } = useContext(AppContext);
  const colors = theme === "dark" ? darkTheme : lightTheme;

  return (
    <View style={[globalStyles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === "dark" ? "light-content" : "dark-content"} />

      <Text style={[globalStyles.title, { color: colors.text }]}>
        Enrolled Courses
      </Text>

      {courses.map((c, i) => (
        <TouchableOpacity
          key={i}
          onPress={() =>
            navigation.navigate("CourseDetail", {
              course: {
                ...c,
                description: getDescription(c.name),
              },
            })
          }
        >
          <View
            style={[
              globalStyles.card,
              {
                backgroundColor: colors.card,
                flexDirection: "row",
                alignItems: "center",
                padding: 15,
                marginVertical: 8,
                borderRadius: 10,
              },
            ]}
          >
            <Ionicons
              name={c.icon}
              size={26}
              color={colors.primary || "#4A90E2"}
              style={{ marginRight: 15 }}
            />

            <View>
              <Text style={{ color: colors.text, fontWeight: "bold" }}>
                {c.name}
              </Text>
              <Text style={{ color: colors.text }}>{c.time}</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}