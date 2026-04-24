import React, { useState } from "react";
import { View, Text, Switch, TouchableOpacity } from "react-native";
import globalStyles from "../../globalStyles";

const Settings = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [bgColor, setBgColor] = useState("#f2f2f2");

  const toggleSwitch = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    setBgColor(newMode ? "#121212" : "#f2f2f2");
  };

  const colors = [ 
    "#f2f2f2", 
    "#ffcccc",
    "#ccffcc",
    "#ccccff",
    "#ffffcc",
    "#ffccff",
  ];

  return (
    <View style={[globalStyles.container, { backgroundColor: bgColor }]}>
      
      {/* Dark Mode Title */}
      <Text
        style={[
          globalStyles.title,
          isDarkMode && globalStyles.darkTitle,
        ]}
      >
        Dark Mode
      </Text>

      {/* Switch Section */}
      <View style={globalStyles.switchContainer}>
        <Text
          style={[
            globalStyles.title,
            isDarkMode && globalStyles.darkTitle,
          ]}
        >
          {isDarkMode ? "ON" : "OFF"}
        </Text>

        <Switch
          value={isDarkMode}
          onValueChange={toggleSwitch}
        />
      </View>

      {/* Choose Color Title */}
      <Text
        style={[
          globalStyles.title,
          isDarkMode && globalStyles.darkTitle,
        ]}
      >
        Choose Background Color
      </Text>

      {/* Color Boxes */}
      <View style={globalStyles.colorContainer}>
        {colors.map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              globalStyles.colorBox,
              { backgroundColor: color },
              bgColor === color && globalStyles.selectedColorBox,
            ]}
            onPress={() => setBgColor(color)}
          />
        ))}
      </View>
    </View>
  );
};

export default Settings;

