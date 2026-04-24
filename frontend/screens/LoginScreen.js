

import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { globalStyles } from "../styling/globalStyles";
import { Modal } from "react-native/types_generated/index";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.replace("Main");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Login</Text>

      <TextInput
  placeholder="Email"
  value={email}
  onChangeText={(text) => setEmail(text)}
  autoCapitalize="none"
  keyboardType="email-address"
  style={globalStyles.input}
/>
      <TextInput placeholder="Password" 
      value={password} 
      secureTextEntry onChangeText={setPassword} style={globalStyles.input} />

      <TouchableOpacity style={globalStyles.button} onPress={login}>
        <Text style={globalStyles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={globalStyles.link} onPress={() => navigation.navigate("Signup")}>
        Create account
      </Text>
    </View>
  );
}


