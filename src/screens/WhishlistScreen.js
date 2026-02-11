import {
  View,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import AppText from "../components/AppText";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Heart, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { FlatList } from "react-native";
import { useAuth } from "../context/AuthContext";
import ListingCards from "../components/ListingCards";

export default function WhishlistScreen() {
  const { user } = useAuth();
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  //console.log(user?.likes);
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
          <AppText
            style={{ fontFamily: "PoppinsMedium" }}
            className="text-white text-2xl"
          >
            Wishlist
          </AppText>
        </View>
        {user?.likes?.length === 0 ? (
          <View
            style={{ height: 140, width: width * 0.9 }}
            className="flex items-center justify-center rounded-xl gap-2 bg-card"
          >
            <Heart size={40} color="white" strokeWidth={2} />
            <AppText className="text-white text-lg">
              No listings available.
            </AppText>
            <AppText className="text-location text-lg">
              Like a listing to see.
            </AppText>
          </View>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            numColumns={1}
            data={user?.likes} // array of items
            renderItem={({ item }) => (
              <ListingCards item={item.listing} context="wishlist" />
            )} // how each item should look
            keyExtractor={(item) => item.id} // unique key for each item
            contentContainerStyle={{ gap: 14, paddingBottom: 80 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
