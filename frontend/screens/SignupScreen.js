

import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { globalStyles } from "../styling/globalStyles";

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigation.replace("Main");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Signup</Text>

      <TextInput
  placeholder="Email"
  value={email}
  onChangeText={(text) => setEmail(text)}
  autoCapitalize="none"
  keyboardType="email-address"
  style={globalStyles.input}
/>
      <TextInput placeholder="Password"
      value={password} secureTextEntry onChangeText={setPassword} style={globalStyles.input} />

      <TouchableOpacity style={globalStyles.button} onPress={signup}>
        <Text style={globalStyles.buttonText}>Signup</Text>
      </TouchableOpacity>
    </View>
  );
}