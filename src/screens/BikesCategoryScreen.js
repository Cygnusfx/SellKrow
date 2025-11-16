import {
  View,
  Text,
  TouchableOpacity,
  TouchableHighlight,
  Image,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRight, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function BikesCategoryScreen() {
  const navigation = useNavigation();
  const icons = {
    motorcycles: require("../../assets/bike.png"),
    scooters: require("../../assets/scooter.png"),
    spareparts: require("../../assets/spare_parts.png"),
    bicycles: require("../../assets/bicycle.png"),
  };
  const ItemsDetails = [
    {
      id: 1,
      title: "Motorcycles",
      icon: "motorcycles",
      size: "w-11 h-11",
    },
    {
      id: 2,
      title: "Scooters",
      icon: "scooters",
      size: "w-12 h-12",
    },
    { id: 3, title: "Spare Parts", icon: "spareparts", size: "w-10 h-10" },
    { id: 4, title: "Bicycles", icon: "bicycles", size: "w-11 h-11" },
  ];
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
          <AppText className="text-white text-2xl font-medium">Bikes</AppText>
        </View>
        <View className="mt-0">
          {ItemsDetails.map((category, index) => (
            <View key={index} className="flex flex-col gap-1">
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate("DetailsScreen", {
                    itemData: { title: category.title },
                    context: "Bikes",
                  });
                }}
                className="rounded-lg"
              >
                <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
                  <View className="flex flex-row items-center gap-4">
                    <View className="rounded-full bg-card w-16 h-16 items-center justify-center">
                      <Image
                        source={icons[category.icon]}
                        className={category.size}
                      />
                    </View>
                    <AppText className="text-white text-lg font-regular">
                      {category.title}
                    </AppText>
                  </View>
                  <ChevronRight size={24} color="white" strokeWidth={1.5} />
                </View>
              </TouchableOpacity>
              <View style={{ height: 1, backgroundColor: "#808080" }}></View>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}
