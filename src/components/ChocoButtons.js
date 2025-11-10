import { View, Text, Dimensions } from "react-native";
import React from "react";

export default function ChocoButtons({ title }) {
  const { width, height } = Dimensions.get("window");
  const newWidth = width / 4 - 18;
  return (
    <View className="flex justify-center items-center gap-2 mb-4">
      <View
        className="bg-smallBut rounded-lg"
        style={{ width: newWidth, height: newWidth }}
      ></View>
      <Text className="text-white text-sm">{title}</Text>
    </View>
  );
}
