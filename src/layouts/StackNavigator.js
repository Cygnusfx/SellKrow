import { View, Text } from "react-native";
import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import Layout from "./Layout.js";

export default function StackNavigator() {
  const Stack = createStackNavigator();
  return (
    <>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Layout" component={Layout} />
        {/* <Stack.Screen name="Listings" component={ListingScreen} /> */}
      </Stack.Navigator>
    </>
  );
}
