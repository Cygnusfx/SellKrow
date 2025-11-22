import { View, Text, Dimensions, FlatList } from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import ListingCards from "../components/ListingCards";
import { useAuth } from "../context/AuthContext";
import { Brackets } from "lucide-react-native";

export default function ListingScreen() {
  const { user } = useAuth();
  const { width, height } = Dimensions.get("window");

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="flex flex-col px-4 py-4 gap-4">
        <View className="flex flex-row items-center py-2 gap-3">
          <AppText className="text-white text-4xl font-regular pb-2">
            My Listings
          </AppText>
        </View>
        {user?.listings?.length === 0 && (
          <View
            style={{ height: 140, width: width * 0.9 }}
            className="flex items-center justify-center rounded-xl gap-2 bg-card"
          >
            <Brackets size={40} color="white" strokeWidth={2} />
            <AppText className="text-white text-lg">
              No listings available.
            </AppText>
            <AppText className="text-location text-lg">
              Post a listing to get started.
            </AppText>
          </View>
        )}
        <FlatList
          showsVerticalScrollIndicator={false}
          numColumns={1}
          data={user?.listings} // array of items
          renderItem={({ item }) => (
            <ListingCards item={item} context="listing" />
          )} // how each item should look
          keyExtractor={(item) => item.id} // unique key for each item
          contentContainerStyle={{ gap: 14, paddingBottom: 80 }}
        />
      </View>
    </SafeAreaView>
  );
}
