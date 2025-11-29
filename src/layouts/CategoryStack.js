import { View, Text } from "react-native";
import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import CategoryScreen from "../screens/CategoryScreen";
import DetailsScreen from "../screens/DetailsScreen";
import MobilesCategoryScreen from "../screens/MobilesCategoryScreen";
import BikesCategoryScreen from "../screens/BikesCategoryScreen";
import ElectronicsScreen from "../screens/ElectronicsCategoryScreen";
import FurnitureCategoryScreen from "../screens/FurnitureCategoryScreen";
import ClothingCategoryScreen from "../screens/ClothingCategoryScreen";
import GamingCategoryScreen from "../screens/GamingCategoryScreen";
import PropertyCategoryScreen from "../screens/PropertyCategoryScreen";

export default function CategoryStack() {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="CategoryScreen" component={CategoryScreen} />
      <Stack.Screen name="DetailsScreen" component={DetailsScreen} />
      <Stack.Screen name="MobilesScreen" component={MobilesCategoryScreen} />
      <Stack.Screen name="BikesScreen" component={BikesCategoryScreen} />
      <Stack.Screen name="ElectronicsScreen" component={ElectronicsScreen} />
      <Stack.Screen
        name="FurnitureScreen"
        component={FurnitureCategoryScreen}
      />
      <Stack.Screen name="ClothingScreen" component={ClothingCategoryScreen} />
      <Stack.Screen name="GamingScreen" component={GamingCategoryScreen} />
      <Stack.Screen name="PropertyScreen" component={PropertyCategoryScreen} />
    </Stack.Navigator>
  );
}
