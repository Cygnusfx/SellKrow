import { View, Text } from "react-native";
import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import CategoryScreen from "../screens/CategoryScreen";
import DetailsScreen from "../screens/DetailsScreen";
import MobilesCategoryScreen from "../screens/MobilesCategoryScreen";
import BikesCategoryScreen from "../screens/BikesCategoryScreen";
import ElectronicsScreen from "../screens/ElectronicsScreen";

export default function CategoryStack() {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="CategoryScreen" component={CategoryScreen} />
      <Stack.Screen name="DetailsScreen" component={DetailsScreen} />
      <Stack.Screen name="MobilesScreen" component={MobilesCategoryScreen} />
      <Stack.Screen name="BikesScreen" component={BikesCategoryScreen} />
      <Stack.Screen name="ElectronicsScreen" component={ElectronicsScreen} />
    </Stack.Navigator>
  );
}
