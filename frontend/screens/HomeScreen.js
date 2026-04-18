

import React, { useContext, useEffect } from "react";
import {
  View,
  Text,
  Image,
  ImageBackground,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppContext } from "../context/AppContext";
import { globalStyles } from "../styling/GlobalStyles";

export default function HomeScreen() {
  const { user, setUser } = useContext(AppContext);

  useEffect(() => {
    const loadUser = async () => {
      const data = await AsyncStorage.getItem("user");
      if (data) setUser(JSON.parse(data));
    };
    loadUser();
  }, []);

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
      }}
      style={{ flex: 1 }}
      blurRadius={3}
    >
      <StatusBar barStyle="light-content" />

      <View style={globalStyles.container}>
        <Text
          style={[
            globalStyles.title,
            { color: "#fff", textAlign: "center" },
          ]}
        >
          Dashboard
        </Text>

        <View style={{ alignItems: "center", marginBottom: 20 }}>
          <Image
            source={{
              uri:
                user?.image ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png",
            }}
            style={{ width: 120, height: 120, borderRadius: 60 }}
          />
        </View>

        <View
          style={[
            globalStyles.card,
            { backgroundColor: "rgba(0,0,0,0.6)" },
          ]}
        >
          <Text style={{ color: "#fff" }}>Name: {user?.name}</Text>
          <Text style={{ color: "#fff" }}>Email: {user?.email}</Text>
          <Text style={{ color: "#fff" }}>SAP ID: {user?.sapId}</Text>
          <Text style={{ color: "#fff" }}>
            Semester: {user?.semester}
          </Text>
          <Text style={{ color: "#fff" }}>GPA: {user?.gpa}</Text>
          <Text style={{ color: "#fff" }}>CGPA: {user?.cgpa}</Text>
        </View>
      </View>
    </ImageBackground>
  );
}