import { NavigationContainer } from "@react-navigation/native";
import "./global.css";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import StackNavigator from "./src/layouts/StackNavigator";
import { Provider as PaperProvider, MD3DarkTheme } from "react-native-paper";

export default function App() {
  return (
    <NavigationContainer>
      <SafeAreaProvider>
        <PaperProvider theme={MD3DarkTheme}>
          <StatusBar style="light" />
          <StackNavigator />
        </PaperProvider>
      </SafeAreaProvider>
    </NavigationContainer>
  );
}
