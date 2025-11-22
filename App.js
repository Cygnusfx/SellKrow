import { NavigationContainer } from "@react-navigation/native";
import "./global.css";
import { useState } from "react";
import { Text } from "react-native";
import { useFonts } from "expo-font";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import StackNavigator from "./src/layouts/StackNavigator";
import AuthStack from "./src/layouts/AuthStack";
import { Provider as PaperProvider, MD3DarkTheme } from "react-native-paper";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";

function RootNavigator() {
  const { user } = useAuth();
  const [fontsLoaded] = useFonts({
    Poppins: require("./assets/fonts/Poppins-Regular.ttf"),
    PoppinsMedium: require("./assets/fonts/Poppins-Medium.ttf"),
    PoppinsSemiBold: require("./assets/fonts/Poppins-SemiBold.ttf"),
    PoppinsBold: require("./assets/fonts/Poppins-Bold.ttf"),
  });
  if (Text.defaultProps == null) {
    Text.defaultProps = {};
  }
  Text.defaultProps.style = { fontFamily: "Poppins" };

  return (
    <NavigationContainer>
      <SafeAreaProvider>
        <PaperProvider theme={MD3DarkTheme}>
          {user ? <StackNavigator /> : <AuthStack />}
        </PaperProvider>
      </SafeAreaProvider>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <RootNavigator />
      </GestureHandlerRootView>
    </AuthProvider>
  );
}
