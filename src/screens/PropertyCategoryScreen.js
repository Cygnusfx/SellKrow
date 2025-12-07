import {
  View,
  Text,
  TouchableOpacity,
  TouchableHighlight,
  Image,
  FlatList,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRight, Heart, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function PropertyCategoryScreen() {
  const navigation = useNavigation();
  const icons = {
    house_sale: require("../../assets/house_apart_sale.png"),
    house_rent: require("../../assets/house_apart_rent.png"),
    land_plots: require("../../assets/land.png"),
    shops_sale: require("../../assets/offices_sale.png"),
    shops_rent: require("../../assets/offices_rent.png"),
    pg_hostel: require("../../assets/pg.png"),
    guest: require("../../assets/guest.png"),
  };
  const ItemsDetails = [
    {
      id: 1,
      title: "For Sale: House & Apartments",
      icon: "house_sale",
      size: "w-12 h-12",
    },
    {
      id: 2,
      title: "For Rent: House & Apartments",
      icon: "house_rent",
      size: "w-10 h-10",
    },
    { id: 3, title: "Land & Plots", icon: "land_plots", size: "w-12 h-12" },
    {
      id: 4,
      title: "For Sale: Shops & Offices",
      icon: "shops_sale",
      size: "w-10 h-10",
    },
    {
      id: 5,
      title: "For Rent: Shops & Offices",
      icon: "shops_rent",
      size: "w-10 h-10",
    },
    { id: 6, title: "PG & Hostel", icon: "pg_hostel", size: "w-10 h-10" },
    { id: 7, title: "Guest Houses", icon: "guest", size: "w-10 h-10" },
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
          <AppText className="text-white text-2xl font-medium">
            Properties
          </AppText>
        </View>
        <View className="pb-20">
          <FlatList
            showsVerticalScrollIndicator={false}
            numColumns={1}
            data={ItemsDetails} // array of items
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              paddingBottom: 40,
            }}
            renderItem={({ item }) => (
              <View className="flex flex-col gap-1">
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate("DetailsScreen", {
                      itemData: { title: item.title },
                      context: "Properties",
                    });
                  }}
                  className="rounded-lg mt-1"
                >
                  <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
                    <View className="flex flex-row items-center gap-4">
                      <View className="rounded-full bg-card w-16 h-16 items-center justify-center">
                        <Image
                          source={icons[item.icon]}
                          className={`w-11 h-11`}
                        />
                      </View>
                      <AppText className="text-white text-lg font-regular">
                        {item.title}
                      </AppText>
                    </View>
                    <ChevronRight size={24} color="white" strokeWidth={1.5} />
                  </View>
                </TouchableOpacity>
                {item.id !== ItemsDetails.length && (
                  <View
                    style={{ height: 1, backgroundColor: "#808080" }}
                  ></View>
                )}
              </View>
            )}
          />
        </View>
        {/* <View className="mt-0">
          {ItemsDetails?.map((category, index) => (
            <View key={index} className="flex flex-col gap-1">
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate("DetailsScreen", {
                    itemData: {
                      title:
                        category.title === "Accessories"
                          ? "Mobile Accessories"
                          : category.title,
                    },
                    context: "Properties",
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
        </View> */}
      </View>
    </SafeAreaView>
  );
}
