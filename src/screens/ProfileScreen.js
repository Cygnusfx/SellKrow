import {
  View,
  Text,
  Dimensions,
  TouchableHighlight,
  Image,
  TouchableOpacity,
} from "react-native";
import AppText from "../components/AppText";
import React from "react";
import Feather from "@expo/vector-icons/Feather";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Box,
  Camera,
  ChevronRight,
  Heart,
  Pen,
  Settings,
  Shield,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const { user } = useAuth();
  console.log("User in ProfileScreen:", user);

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="flex flex-col px-4 py-4">
        <View className="py-2">
          <AppText className="text-white text-4xl font-regular">
            Profile
          </AppText>
        </View>
        <View
          //   style={{ width: width * 0.9 }}
          className="flex flex-row items-center gap-6 py-4"
        >
          {!user.avatarUrl ? (
            <View
              style={{
                width: width * 0.25,
                height: width * 0.25,
                borderRadius: 50,
              }}
              className="rounded-full bg-black border-2 border-dashed border-gray-500 flex items-center justify-center"
            >
              <Camera size={40} color="white" strokeWidth={1.5} />
            </View>
          ) : (
            <View
              style={{ width: width * 0.25, height: width * 0.25 }}
              className="rounded-full "
            >
              <Image
                source={{ uri: user?.avatarUrl }}
                style={{
                  resizeMode: "cover",
                  height: width * 0.25,
                  width: width * 0.25,
                }}
                className="rounded-full "
              />
            </View>
          )}
          <View style={{ width: width * 0.6 }} className="flex flex-col">
            <View className="flex flex-row justify-between items-center">
              <AppText className="text-white text-2xl font-regular">
                {user?.authorName}
              </AppText>
              <TouchableHighlight
                onPress={() => {
                  navigation.navigate("ProfileEditScreen");
                }}
                className="rounded-lg"
              >
                <View className="flex justify-center items-center p-2 bg-interactButton rounded-xl border border-stroke">
                  <Pen size={18} color="white" strokeWidth={1.5} />
                </View>
              </TouchableHighlight>
            </View>
            <AppText
              style={{ width: width * 0.5 }}
              className="text-location text-md font-regular leading-5"
            >
              {user?.description || "Describe what you are selling..."}
            </AppText>
          </View>
        </View>
        <View className="flex flex-col gap-1 mt-6">
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("MyOrders");
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                <Box size={50} color="white" strokeWidth={1.5} />
                <AppText className="text-white text-2xl font-regular">
                  My Orders
                </AppText>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={1.5} />
            </View>
          </TouchableOpacity>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Whishlist");
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                <Heart size={50} color="white" strokeWidth={1.5} />
                <AppText className="text-white text-2xl font-regular">
                  Whishlist
                </AppText>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={1.5} />
            </View>
          </TouchableOpacity>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Settings");
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                <Settings size={50} color="white" strokeWidth={1.5} />
                <AppText className="text-white text-2xl font-regular">
                  Settings
                </AppText>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={1.5} />
            </View>
          </TouchableOpacity>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("HelpSupport");
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                <Shield size={50} color="white" strokeWidth={1.5} />
                <AppText className="text-white text-2xl font-regular">
                  Help & Support
                </AppText>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={1.5} />
            </View>
          </TouchableOpacity>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
        </View>
      </View>
    </SafeAreaView>
  );
}
