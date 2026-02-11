import {
  View,
  Text,
  ViewComponent,
  Dimensions,
  FlatList,
  TouchableHighlight,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import React, { use, useEffect, useState } from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import ChocoButtons from "../components/ChocoButtons.js";
import ItemCards from "../components/ItemCards.js";
import { Bell, ChevronRight, MessageCircle } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext.js";
import { useNotificationsContext } from "../context/NotificationsProvider";
import { API_URL_DEVICE } from "@env";
import { supabase } from "../context/Supabase.js";

export default function HomeScreen() {
  const { width, height } = Dimensions.get("window");
  const navigation = useNavigation();
  const { user, logout, refreshUser } = useAuth();
  const { expoPushToken, notification, sendLocalNotification } =
    useNotificationsContext();
  const [listings, setListings] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const tabData = [
    { id: 0, title: "Cars", icon: "car" },
    { id: 1, title: "Properties", icon: "property" },
    { id: 3, title: "Mobiles", icon: "mobile" },
    { id: 4, title: "Gaming", icon: "console" },
    { id: 5, title: "Bikes", icon: "bike" },
    { id: 6, title: "Appliances", icon: "appliance" },
    { id: 7, title: "Furniture", icon: "furniture" },
    { id: 8, title: "See all", icon: "more" },
  ];
  const icons = {
    car: require("../../assets/car.png"),
    property: require("../../assets/property.png"),
    mobile: require("../../assets/phone.png"),
    console: require("../../assets/gaming.png"),
    bike: require("../../assets/bike.png"),
    appliance: require("../../assets/appliances.png"),
    furniture: require("../../assets/sofa.png"),
    more: require("../../assets/tv.png"),
  };
  const fetchListings = async () => {
    try {
      const response = await fetch(
        `${API_URL_DEVICE}/api/post/home_posts?longitude=${user?.longitude}&latitude=${user?.latitude}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user?.userData?.access_token}`,
          },
        },
      );
      const data = await response.json();
      setListings(data.listings);
      // console.log(data);
    } catch (error) {
      console.error("Error fetching listings:", error);
    }
  };
  useEffect(() => {
    fetchListings();
  }, [user?.longitude, user?.latitude]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await fetchListings();
    } catch (error) {
      console.error("Error refreshing listings:", error);
    } finally {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) await refreshUser(session);
      setIsRefreshing(false);
    }
  };
  // console.log("Listings on Home Screen:", listings);
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <FlatList
        showsVerticalScrollIndicator={false}
        numColumns={2}
        data={listings} // array of items
        refreshing={isRefreshing}
        onRefresh={handleRefresh}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
        renderItem={({ item }) => <ItemCards item={item} />} // how each item should look
        keyExtractor={(item) => item.id} // unique key for each item
        contentContainerStyle={{
          gap: 14,
          paddingHorizontal: 14,
          paddingBottom: 20,
        }}
        columnWrapperStyle={{
          gap: 7,
        }}
        ListHeaderComponent={
          <View className="flex flex-col gap-4 mt-4">
            <View className="flex flex-row justify-between items-center">
              <TouchableHighlight
                onPress={() => {
                  navigation.navigate("SelectLocationScreen", {
                    itemData: { context: "home_screen" },
                  });
                  // handleSubmit();
                }}
              >
                <View
                  // style={{ width: width * 0.5, height: width * 0.12 }}
                  className="flex flex-row gap-3 justify-between items-center bg-smallBut rounded-full px-4 py-3 "
                >
                  <AppText className="text-white text-md mt-1">
                    {user?.location ? user.location : "Select Location"}
                  </AppText>
                  <ChevronRight size={22} color="white" strokeWidth={2} />
                </View>
              </TouchableHighlight>
              <View className="flex flex-row gap-2">
                {/* <TouchableHighlight
                  // onPress={() =>
                  //   sendLocalNotification({
                  //     title: "Listing Uploaded!",
                  //     body: "Your listing is now live.",
                  //     data: { screen: "Listings" },
                  //   })
                  // }
                  className="rounded-full"
                >
                  <View
                    // style={{ width: width * 0.12, height: width * 0.12 }}
                    className="flex flex-row gap-2 justify-center items-center bg-smallBut rounded-full p-3 "
                  >
                    <Bell size={22} color="white" strokeWidth={2} />
                  </View>
                </TouchableHighlight> */}
                <TouchableHighlight
                  onPress={() => {
                    navigation.navigate("ChatScreen");
                  }}
                  className="rounded-full"
                >
                  <View
                    // style={{ width: width * 0.12, height: width * 0.12 }}
                    className="flex flex-row gap-2 justify-center items-center bg-smallBut rounded-full p-3 "
                  >
                    <MessageCircle size={22} color="white" strokeWidth={2} />
                  </View>
                </TouchableHighlight>
              </View>
            </View>
            <TouchableHighlight
              style={{ borderRadius: 50, overflow: "hidden" }}
              onPress={() => {
                navigation.navigate("SearchScreen", {
                  itemData: "",
                });
                // handleSubmit();
              }}
            >
              <View
                style={{ height: width * 0.14 }}
                className="flex flex-row items-center gap-3 bg-smallBut rounded-full px-4"
              >
                <Feather name="search" size={22} color="white" />
                <AppText className="text-location text-lg">
                  Search "Playstation"
                </AppText>
              </View>
            </TouchableHighlight>
            <FlatList
              showsVerticalScrollIndicator={false}
              numColumns={4}
              data={tabData} // array of items
              renderItem={({ item, index }) => (
                <ChocoButtons
                  title={item.title}
                  icon={icons[item.icon]}
                  index={index}
                />
              )} // how each item should look
              keyExtractor={(item) => item.id} // unique key for each item
              // contentContainerStyle={{ gap: 14 }}
              columnWrapperStyle={{
                gap: 14,
              }}
            />
            <AppText className="text-white text-lg font-semibold mt-0">
              Recommendations
            </AppText>
          </View>
        }
      />
    </SafeAreaView>
  );
}
