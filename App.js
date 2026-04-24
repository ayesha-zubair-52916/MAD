

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./frontend/screens/LoginScreen";
import SignupScreen from "./frontend/screens/SignupScreen";
import MainScreen from "./frontend/screens/MainScreen";
import MoviesScreen from "./frontend/screens/MoviesScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: "#4F46E5" },
          headerTintColor: "#fff",
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Main" component={MainScreen} options={{headerShown:false}}/>
        <Stack.Screen name="Movies" component={MoviesScreen}  />
      </Stack.Navigator>
    </NavigationContainer>
  );
}