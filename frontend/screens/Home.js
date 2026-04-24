import React from "react";
import { Text, TouchableOpacity, ImageBackground } from "react-native";
import globalStyles from "../../globalStyles";

const Home = ({ navigation }) => {
  return (
    <ImageBackground
      source={require("../../assets/bg.jpg")} 
      style={globalStyles.background}
    >
      <Text style={globalStyles.title}>Student App</Text>

      <TouchableOpacity
        style={globalStyles.button}
        onPress={() => navigation.navigate("Profile")}
      >
        <Text style={globalStyles.buttonText}>Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={globalStyles.button}
        onPress={() => navigation.navigate("Settings")}
      >
        <Text style={globalStyles.buttonText}>Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={globalStyles.button}
        onPress={() => navigation.navigate("Contact")}
      >
        <Text style={globalStyles.buttonText}>Contact</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
};

export default Home;


