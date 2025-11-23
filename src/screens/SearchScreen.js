import {
  View,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import React, { useState } from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { MoveLeft, Search } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import ItemCards from "../components/ItemCards";
import { useAuth } from "../context/AuthContext";
import { API_URL_DEVICE } from "@env";
import { ToastAndroid } from "react-native";

export default function SearchScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [fetchedItems, setFetchedItems] = useState([]);

  const handleSearch = async () => {
    try {
      if (text.trim() === "") {
        ToastAndroid.show("Please enter a search term", ToastAndroid.SHORT);
        return;
      }
      const response = await fetch(
        `${API_URL_DEVICE}/api/map/search_map_based_posts?lat=${user?.latitude}&lng=${user?.longitude}&search=${text}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();
      // console.log("Search results:", data.listings);
      setFetchedItems(data.listings);
    } catch (error) {
      ToastAndroid.show("Error searching products", ToastAndroid.SHORT);
      console.error("Search error:", error);
    }
  };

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
          <AppText className="text-white text-2xl font-medium">Search</AppText>
        </View>
        <View
          style={{ paddingBottom: 14, paddingTop: 7 }}
          className="flex flex-row items-center px-0 gap-4"
        >
          {/* <View className="flex flex-col py-2 gap-3"> */}
          <TextInput
            className="flex-1 h-12 text-white rounded-full bg-card2 px-4"
            placeholderTextColor="#999"
            onChangeText={setText}
            value={text}
            placeholder="Search Products"
            multiline={false}
            numberOfLines={1}
          />
          <TouchableHighlight
            style={{}}
            onPress={() => {
              handleSearch();
              //   setIsVisibleExpanded(true);
            }}
            className="rounded-full"
          >
            <View className="flex flex-row gap-2 justify-center items-center bg-blue-500 rounded-full h-12 w-12 p-3 ">
              <Search size={22} color="white" />
            </View>
          </TouchableHighlight>

          {/* </View> */}
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}
          numColumns={2}
          data={fetchedItems} // array of items
          renderItem={({ item }) => <ItemCards item={item} />} // how each item should look
          keyExtractor={(item) => item.id} // unique key for each item
          contentContainerStyle={{
            gap: 14,
            paddingTop: 0,
            paddingBottom: 120,
          }}
          columnWrapperStyle={{
            gap: 8,
          }}
        />
      </View>
    </SafeAreaView>
  );
}
