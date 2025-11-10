import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import React from "react";
import {
  Calendar,
  ChevronRight,
  EllipsisVertical,
  Eye,
  Heart,
  MapPin,
  Pen,
} from "lucide-react-native";

export default function ListingCards() {
  const { width, height } = Dimensions.get("window");
  const newWidth = width * 0.37;
  const newHeight = (newWidth * 4) / 5;
  return (
    <View className="flex flex-col gap-4 p-4 bg-card2 rounded-xl">
      <View className="flex flex-row gap-5 items-center">
        <View
          style={{ width: newWidth, height: newHeight }}
          className="bg-smallBut rounded-xl "
        ></View>
        <View
          style={{ height: newHeight, width: width * 0.42 }}
          className="flex flex-col justify-between"
        >
          <View className="flex flex-col gap-2">
            <View className="flex flex-row justify-between items-center">
              <View className="flex flex-row items-baseline">
                <Text className="text-money text-4xl font-bold">₹2700</Text>
                <Text className="text-money text-md font-bold">/day</Text>
              </View>
              <View className="flex justify-center items-center p-2 bg-interactButton rounded-xl border border-stroke">
                <EllipsisVertical size={14} color="white" strokeWidth={1.5} />
              </View>
            </View>
            <View className="flex flex-col">
              <Text className="text-white text-md leading-5">
                BMW 3 Series 2018
              </Text>
              <Text className="text-white text-md leading-5">2024-10000km</Text>
            </View>
          </View>
          <View className="flex flex-row items-center gap-3">
            <View className="flex flex-row items-center gap-1">
              <Eye size={14} color="white" strokeWidth={1.5} />
              <Text className="text-white text-md">: 120</Text>
            </View>
            <View
              style={{ height: 14, width: 2, backgroundColor: "#808080" }}
            ></View>
            <View className="flex flex-row items-center gap-1">
              <Heart size={14} color="white" strokeWidth={1.5} />
              <Text className="text-white text-md">: 120</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={{ height: 1, backgroundColor: "#808080" }}></View>
      <View className="flex flex-row items-center gap-2">
        <Calendar size={22} color="white" strokeWidth={1.5} />
        <Text className="text-white text-md">24 Oct 2025 - 24 Nov 2025</Text>
        <View className="flex flex-row items-center gap-2 ml-auto px-4 py-1 bg-card rounded-full">
          <Text className="text-green-400 text-md">Active</Text>
        </View>
      </View>
    </View>
  );
}
