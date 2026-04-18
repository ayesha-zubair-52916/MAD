
import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppContext } from "../context/AppContext";
import { lightTheme, darkTheme, globalStyles } from "../styling/GlobalStyles";

export default function AuthScreen({ navigation }) {
  const { setUser, theme } = useContext(AppContext);
  const colors = theme === "dark" ? darkTheme : lightTheme;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    const data = {
      email,
      password,
      name: "Student",
      sapId: "12345",
      semester: "1",
      gpa: "0",
      cgpa: "0",
      courses: [],
      image: null,
    };

    await AsyncStorage.setItem("user", JSON.stringify(data));
    await AsyncStorage.setItem("isLoggedIn", "true");

    setUser(data);
    navigation.replace("Main");
  };

  const login = async () => {
    const stored = await AsyncStorage.getItem("user");
    if (!stored) return alert("No user found");

    const user = JSON.parse(stored);

    if (user.email === email && user.password === password) {
      await AsyncStorage.setItem("isLoggedIn", "true");
      setUser(user);
      navigation.replace("Main");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/building.jpg")}
      style={{ flex: 1 }}
      blurRadius={3}
    >
      <StatusBar barStyle="light-content" />

      <View
        style={[
          globalStyles.container,
          { justifyContent: "center" },
        ]}
      >
        <Text style={[globalStyles.title, { color: "#fff" }]}>
          Student Portal
        </Text>

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name="mail" size={20} color="#fff" />
          <TextInput
            placeholder="Email"
            placeholderTextColor="#ccc"
            style={[globalStyles.input, { color: "#fff", flex: 1 }]}
            onChangeText={setEmail}
          />
        </View>

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name="lock-closed" size={20} color="#fff" />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#ccc"
            secureTextEntry
            style={[globalStyles.input, { color: "#fff", flex: 1 }]}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity
          style={[globalStyles.button, { backgroundColor: colors.primary }]}
          onPress={login}
        >
          <Text style={globalStyles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, { backgroundColor: "#555" }]}
          onPress={signup}
        >
          <Text style={globalStyles.buttonText}>Signup</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}
