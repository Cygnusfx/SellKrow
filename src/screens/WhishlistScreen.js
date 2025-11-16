import { View, Text, TouchableHighlight, TouchableOpacity } from "react-native";
import AppText from "../components/AppText";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function WhishlistScreen() {
  const navigation = useNavigation();
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="flex flex-col px-4 py-4">
        <View className="flex flex-row items-center py-2 gap-3">
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            className="overflow-hidden rounded-lg"
          >
            <MoveLeft size={40} color="white" strokeWidth={1.5} />
          </TouchableOpacity>
          <AppText style={{ fontFamily: "PoppinsMedium" }} className="text-white text-2xl">Wishlist</AppText>
        </View>
      </View>
    </SafeAreaView>
  );
}
