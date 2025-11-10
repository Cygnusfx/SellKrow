import { View, Text, ViewComponent, Dimensions, FlatList } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import ChocoButtons from "../components/ChocoButtons.js";
import ItemCards from "../components/ItemCards.js";

export default function HomeScreen() {
  const { width, height } = Dimensions.get("window");
  const tabData = [
    { id: 0, title: "Cars" },
    { id: 1, title: "Properties" },
    { id: 3, title: "Mobiles" },
    { id: 4, title: "Consoles" },
    { id: 5, title: "Bikes" },
    { id: 6, title: "Appliances" },
    { id: 7, title: "Furniture" },
    { id: 8, title: "See all" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background">
      <FlatList
        showsVerticalScrollIndicator={false}
        numColumns={2}
        data={tabData} // array of items
        renderItem={({ item }) => <ItemCards title={item.title} />} // how each item should look
        keyExtractor={(item) => item.id} // unique key for each item
        contentContainerStyle={{ gap: 14, paddingHorizontal: 16 }}
        columnWrapperStyle={{
          gap: 14,
        }}
        ListHeaderComponent={
          <View className="flex flex-col gap-4 mt-4">
            <View className="flex flex-row justify-between items-center">
              <View
                style={{ width: width * 0.5, height: width * 0.12 }}
                className="flex flex-row gap-2 justify-center items-center bg-smallBut rounded-full p-3 "
              >
                <Text className="text-white text-md">
                  Dilshad Garden, Delhi
                </Text>
                <Feather name="chevron-right" size={20} color="white" />
              </View>
              <View
                style={{ width: width * 0.12, height: width * 0.12 }}
                className="flex flex-row gap-2 justify-center items-center bg-smallBut rounded-full p-3 "
              >
                <Feather name="bell" size={22} color="white" />
              </View>
            </View>
            <View
              style={{ height: width * 0.12 }}
              className="flex flex-row items-center gap-3 bg-smallBut rounded-full px-4"
            >
              <Feather name="search" size={22} color="white" />
              <Text className="text-location text-lg">
                Search "Playstation"
              </Text>
            </View>
            <FlatList
              showsVerticalScrollIndicator={false}
              numColumns={4}
              data={tabData} // array of items
              renderItem={({ item }) => <ChocoButtons title={item.title} />} // how each item should look
              keyExtractor={(item) => item.id} // unique key for each item
              // contentContainerStyle={{ gap: 14 }}
              columnWrapperStyle={{
                gap: 14,
              }}
            />
            <Text className="text-white text-lg font-semibold mt-0">
              Recommendations
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
