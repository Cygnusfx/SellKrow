import { View, Text, Dimensions, FlatList } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import ListingCards from "../components/ListingCards";

export default function ListingScreen() {
  const { width, height } = Dimensions.get("window");

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="flex flex-col px-4 py-4 gap-4">
        <View className="flex flex-row items-center py-2 gap-3">
          <Text className="text-white text-4xl font-regular">My Listings</Text>
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}
          numColumns={1}
          data={[1, 2, 3, 4, 5]} // array of items
          renderItem={({ item }) => <ListingCards />} // how each item should look
          keyExtractor={(item) => item.toString()} // unique key for each item
          contentContainerStyle={{ gap: 14, paddingBottom: 60 }}
        />
      </View>
    </SafeAreaView>
  );
}
