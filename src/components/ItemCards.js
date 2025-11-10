import { View, Text, Dimensions } from "react-native";
import React from "react";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";


export default function ItemCards() {
  const { height, width } = Dimensions.get("window");
  return (
    <View
      style={{ height: 300, width: width * 0.45 }}
      className="flex flex-col bg-card rounded-lg overflow-hidden"
    >
      <View style={{ height: 160 }} className="bg-black"></View>
      <View
        style={{ height: 140 }}
        className="px-4 py-4 flex flex-col justify-between"
      >
        <View className="flex flex-row items-baseline">
          <Text className="text-money text-3xl font-bold">₹2700</Text>
          <Text className="text-money text-md font-bold">/day</Text>
        </View>
        <View>
          <Text className="text-white text-md leading-5">
            BMW 3 Series 2018
          </Text>
          <Text className="text-white text-md leading-5">2024-10000km</Text>
        </View>
        <View className="flex flex-row items-center gap-2">
          <SimpleLineIcons name="location-pin" size={14} color="#969696" />
          <Text className="text-location text-md">Dilshad Garden, Delhi</Text>
        </View>
      </View>
    </View>
  );
}
