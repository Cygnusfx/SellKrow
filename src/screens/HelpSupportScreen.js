import { View, Text, TouchableHighlight, TouchableOpacity } from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function HelpSupportScreen() {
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
          <AppText className="text-white text-2xl font-medium">
            Help & Support
          </AppText>
        </View>
      </View>
    </SafeAreaView>
  );
}
