import {
  View,
  Text,
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { CarFront, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function CategoryScreen() {
  const { width, height } = Dimensions.get("window");
  const navigation = useNavigation();
  const newWidth = width * 0.45;
  const newHeight = (newWidth * 5) / 4;

  const icons = {
    car: require("../../assets/car.png"),
    property: require("../../assets/property.png"),
    phone: require("../../assets/phone.png"),
    gaming: require("../../assets/gaming.png"),
    bike: require("../../assets/bike.png"),
    appliances: require("../../assets/appliances.png"),
    furniture: require("../../assets/furniture.png"),
    clothing: require("../../assets/clothings.png"),
  };
  const ItemsDetails = [
    {
      id: 1,
      title: "Cars",
      icon: "car",
    },
    {
      id: 2,
      title: "Properties",
      icon: "property",
    },
    { id: 3, title: "Mobiles", icon: "phone" },
    { id: 4, title: "Gaming", icon: "gaming" },
    { id: 5, title: "Bikes", icon: "bike" },
    {
      id: 6,
      title: "Appliances",
      icon: "appliances",
    },
    { id: 7, title: "Furniture", icon: "furniture" },
    { id: 8, title: "Clothing", icon: "clothing" },
  ];
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <FlatList
        showsVerticalScrollIndicator={false}
        numColumns={2}
        data={ItemsDetails} // array of items
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              if (item.title === "Mobiles")
                navigation.navigate("MobilesScreen");
              else if (item.title === "Bikes")
                navigation.navigate("BikesScreen");
              else if (item.title === "Appliances")
                navigation.navigate("ElectronicsScreen");
              else if (item.title === "Furniture")
                navigation.navigate("FurnitureScreen");
              else if (item.title === "Clothing")
                navigation.navigate("ClothingScreen");
              else if (item.title === "Gaming") navigation.navigate("GamingScreen");
              else if (item.title === "Properties")
                navigation.navigate("PropertyScreen");
              else
                navigation.navigate("DetailsScreen", {
                  itemData: item,
                  context: item.title,
                });
            }}
          >
            <View
              style={{ height: newHeight, width: newWidth }}
              className="flex flex-col items-center justify-center py-2 gap-3 bg-card2 rounded-xl"
            >
              {/* <View className="w-16 h-16 rounded-full flex items-center justify-center"> */}
              <Image source={icons[item.icon]} className="w-16 h-16" />
              {/* </View> */}
              <AppText className="text-white text-lg font-regular">
                {item.title}
              </AppText>
            </View>
          </TouchableOpacity>
        )} // how each item should look
        keyExtractor={(item) => item.id} // unique key for each item
        contentContainerStyle={{
          gap: 7,
          paddingHorizontal: 14,
          paddingVertical: 14,
        }}
        columnWrapperStyle={{
          gap: 7,
        }}
        ListHeaderComponent={
          <View>
            <AppText className="text-white text-2xl font-regular px-2 mb-4">
              What are you selling?
            </AppText>
          </View>
        }
      />
    </SafeAreaView>
  );
}
