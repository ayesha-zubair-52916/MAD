

import React, { useContext, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppContext } from "../context/AppContext";
import { lightTheme, darkTheme, globalStyles } from "../styling/GlobalStyles";

const images = [
  "https://cdn-icons-png.flaticon.com/512/149/149071.png",
  "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
  "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
];

export default function EditProfile() {
  const { user, setUser, theme } = useContext(AppContext);
  const colors = theme === "dark" ? darkTheme : lightTheme;

  const [name, setName] = useState(user?.name);
  const [sapId, setSapId] = useState(user?.sapId);   
  const [semester, setSemester] = useState(user?.semester);
  const [gpa, setGpa] = useState(user?.gpa);
  const [cgpa, setCgpa] = useState(user?.cgpa);
  const [image, setImage] = useState(user?.image);

  const update = async () => {
    const updated = {
      ...user,
      name,
      sapId,  
      semester,
      gpa,
      cgpa,
      image,
    };

    await AsyncStorage.setItem("user", JSON.stringify(updated));
    setUser(updated);
    alert("Updated!");
  };

  return (
    <ScrollView stylestyle={{ flex: 1, backgroundColor: colors.background }}
  contentContainerStyle={{ padding: 35, paddingBottom: 80 }}>
      
      <Text style={[globalStyles.title, { color: colors.text }]}>
        Edit Profile
      </Text>

      {/* IMAGE SELECTION */}
      <Text style={{ color: colors.text, marginBottom: 10 }}>
        Select Profile Picture
      </Text>

      <View style={{ flexDirection: "row", marginBottom: 15 }}>
        {images.map((img, i) => (
          <TouchableOpacity key={i} onPress={() => setImage(img)}>
            <Image
              source={{ uri: img }}
              style={{
                width: 70,
                height: 70,
                borderRadius: 35,
                marginRight: 10,
                borderWidth: image === img ? 3 : 0,
                borderColor: colors.primary,
              }}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* INPUTS */}
      <TextInput
        placeholder="Name"
        placeholderTextColor="#999"
        value={name}
        onChangeText={setName}
        style={[globalStyles.input, { backgroundColor: colors.input, color: colors.text }]}
      />

      {/* ✅ SAP ID INPUT */}
      <TextInput
        placeholder="SAP ID"
        keyboardType="numeric"
        placeholderTextColor="#999"
        value={sapId}
        onChangeText={setSapId}
        style={[globalStyles.input, { backgroundColor: colors.input, color: colors.text }]}
      />

      <TextInput
        placeholder="Semester"
        placeholderTextColor="#999"
        value={semester}
        onChangeText={setSemester}
        style={[globalStyles.input, { backgroundColor: colors.input, color: colors.text }]}
      />

      <TextInput
        placeholder="GPA"
        placeholderTextColor="#999"
        value={gpa}
        onChangeText={setGpa}
        style={[globalStyles.input, { backgroundColor: colors.input, color: colors.text }]}
      />

      <TextInput
        placeholder="CGPA"
        placeholderTextColor="#999"
        value={cgpa}
        onChangeText={setCgpa}
        style={[globalStyles.input, { backgroundColor: colors.input, color: colors.text }]}
      />

      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: colors.primary }]}
        onPress={update}
      >
        <Text style={globalStyles.buttonText}>Update Profile</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}