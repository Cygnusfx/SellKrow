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
import { ChevronRight, Heart, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function ClothingCategoryScreen() {
  const navigation = useNavigation();
  const icons = {
    men: require("../../assets/tshirt.png"),
    women: require("../../assets/women.png"),
    kid: require("../../assets/kids.png"),
  };
  const ItemsDetails = [
    {
      id: 1,
      title: "Mens",
      icon: "men",
      size: "w-12 h-12",
    },
    {
      id: 2,
      title: "Women",
      icon: "women",
      size: "w-10 h-10",
    },
    { id: 3, title: "Kids", icon: "kid", size: "w-10 h-10" },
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
          <AppText className="text-white text-2xl font-medium">Clothing</AppText>
        </View>
        <View className="mt-0">
          {ItemsDetails?.map((category, index) => (
            <View key={index} className="flex flex-col gap-1">
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate("DetailsScreen", {
                    itemData: { title: category.title },
                    context: "Clothing",
                  });
                }}
                className="rounded-lg mt-1"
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
