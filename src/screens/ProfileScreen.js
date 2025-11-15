import { View, Text, Dimensions, TouchableHighlight } from "react-native";
import React from "react";
import Feather from "@expo/vector-icons/Feather";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Box,
  ChevronRight,
  Heart,
  Pen,
  Settings,
  Shield,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="flex flex-col px-4 py-4">
        <View className="py-2">
          <Text className="text-white text-4xl font-regular">Profile</Text>
        </View>
        <View
          //   style={{ width: width * 0.9 }}
          className="flex flex-row items-center gap-6 py-4"
        >
          <View
            style={{ width: width * 0.25, height: width * 0.25 }}
            className="bg-smallBut rounded-full "
          ></View>
          <View style={{ width: width * 0.6 }} className="flex flex-col">
            <View className="flex flex-row justify-between items-center">
              <Text className="text-white text-2xl font-regular">John Doe</Text>
              <View className="flex justify-center items-center p-2 bg-interactButton rounded-xl border border-stroke">
                <Pen size={18} color="white" strokeWidth={1.5} />
              </View>
            </View>
            <Text
              style={{ width: width * 0.5 }}
              className="text-location text-lg font-regular leading-6"
            >
              Describe what you are selling...
            </Text>
          </View>
        </View>
        <View className="flex flex-col gap-1 mt-6">
          <TouchableHighlight
            onPress={() => {
              navigation.navigate("MyOrders");
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                <Box size={50} color="white" strokeWidth={1.2} />
                <Text className="text-white text-2xl font-regular">
                  My Orders
                </Text>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={1.2} />
            </View>
          </TouchableHighlight>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
          <TouchableHighlight
            onPress={() => {
              navigation.navigate("Whishlist");
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                <Heart size={50} color="white" strokeWidth={1.2} />
                <Text className="text-white text-2xl font-regular">
                  Whishlist
                </Text>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={1.2} />
            </View>
          </TouchableHighlight>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
          <TouchableHighlight
            onPress={() => {
              navigation.navigate("Settings");
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                <Settings size={50} color="white" strokeWidth={1.2} />
                <Text className="text-white text-2xl font-regular">
                  Settings
                </Text>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={1.2} />
            </View>
          </TouchableHighlight>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
          <TouchableHighlight
            onPress={() => {
              navigation.navigate("HelpSupport");
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                <Shield size={50} color="white" strokeWidth={1.2} />
                <Text className="text-white text-2xl font-regular">
                  Help & Support
                </Text>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={1.2} />
            </View>
          </TouchableHighlight>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
        </View>
      </View>
    </SafeAreaView>
  );
}
