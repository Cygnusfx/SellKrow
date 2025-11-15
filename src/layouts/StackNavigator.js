import { View, Text } from "react-native";
import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import Layout from "./Layout.js";
import ChatScreen from "../screens/ChatScreen.js";
import ImageSelectionScreen from "../screens/ImageSelectionScreen.js";
import SelectLocationScreen from "../screens/SelectLocationScreen.js";
import PriceSelectionScreen from "../screens/PriceSelectionScreen.js";
import UserSelectionScreen from "../screens/UserSelectionScreen.js";

export default function StackNavigator() {
  const Stack = createStackNavigator();
  return (
    <>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="Layout" component={Layout} />
        <Stack.Screen name="ChatScreen" component={ChatScreen} />
        <Stack.Screen name="ImageScreen" component={ImageSelectionScreen} />
        <Stack.Screen
          name="SelectLocationScreen"
          component={SelectLocationScreen}
        />
        <Stack.Screen name="PriceSelectionScreen" component={PriceSelectionScreen} />
        <Stack.Screen name="UserSelectionScreen" component={UserSelectionScreen} />

        {/* <Stack.Screen name="Listings" component={ListingScreen} /> */}
      </Stack.Navigator>
    </>
  );
}
