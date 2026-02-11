import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Image,
  StyleSheet,
  Modal,
  Touchable,
  Animated,
  PanResponder,
  FlatList,
  Linking,
  Platform,
  ToastAndroid,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import React, { use, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownLeft,
  ChevronRight,
  Heart,
  MapPin,
  MoveLeft,
  Trash2,
} from "lucide-react-native";
import AppText from "../components/AppText";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import DraggableBottomSheet from "../components/DraggableBottomSheet";
import {
  MapView,
  Camera,
  Images,
  PointAnnotation,
  ShapeSource,
  CircleLayer,
  RasterSource,
  RasterLayer,
  SymbolLayer,
} from "@maplibre/maplibre-react-native";
import { API_URL_DEVICE } from "@env";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../context/Supabase";

export default function ListingDetailScreen({ route }) {
  const { item } = route.params;
  const { user, refreshUser } = useAuth();
  const [fetchedItem, setFetchedItem] = useState(null);
  //console.log("Fetched Item Details:", fetchedItem?.adData?.details);
  // console.log("Listing Detail Item:", item);
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const [isLiked, setIsLiked] = React.useState(false);
  const [initialLiked, setInitialLiked] = React.useState(false);
  const [isMyPost, setIsMyPost] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [statusLoading, setStatusLoading] = React.useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "orange",
    },
    background: {
      position: "absolute",
      left: 0,
      right: 0,
      top: 0,
      height: height * 0.4,
      zIndex: 0,
    },
    button: {
      padding: 15,
      alignItems: "center",
      borderRadius: 5,
    },
    text: {
      backgroundColor: "transparent",
      fontSize: 15,
      color: "#fff",
    },
    container: { flex: 1 },
    map: { width: "100%", height: "100%" },
  });

  const newWidth = width * 0.93;
  const newHeight = (newWidth * 3) / 4;

  const handleSoldOut = async () => {
    try {
      setStatusLoading(true);
      const response = await fetch(`${API_URL_DEVICE}/api/post/updateStatus`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.userData?.access_token}`,
        },
        body: JSON.stringify({
          postId: item.id,
          status: "Sold",
        }),
      });
      if (response.status === 200) {
        ToastAndroid.show("Item marked as sold", ToastAndroid.SHORT);
      }
    } catch (error) {
      console.error("Error marking item as sold:", error);
      ToastAndroid.show("Error marking item as sold", ToastAndroid.SHORT);
    } finally {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) await refreshUser(session);
      setStatusLoading(false);
    }
  };

  const approximate = (value, decimals = 3) => Number(value.toFixed(decimals));

  const lat = approximate(Number(fetchedItem?.latitude), 3);
  const lng = approximate(Number(fetchedItem?.longitude), 3);

  const openInMaps = (lat, lng) => {
    const url = Platform.select({
      ios: `http://maps.apple.com/?ll=${lat},${lng}`,
      android: `https://www.google.com/maps?q=${lat},${lng}`,
    });

    Linking.openURL(url);
  };

  const handleLikeItem = async (postId, userId) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL_DEVICE}/api/like/like_post`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.userData?.access_token}`,
        },
        body: JSON.stringify({ postId, userId }),
      });
      const data = await response.json(); // ✅ THIS IS IMPORTANT
      setIsLiked(data.liked); // ✅ Only source of truth
      setLoading(false);
    } catch (error) {
      console.error("Error liking item:", error);
      ToastAndroid.show("Error liking item", ToastAndroid.SHORT);
    } finally {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) await refreshUser(session);
    }
  };

  useEffect(() => {
    fetchItemDetails();
    if (user && item && initialLiked === false) {
      const userHadLiked = user?.likes?.some((like) =>
        like?.listing?.likes.some((like) => like.listingId === item.id),
      );
      // console.log("User had liked:", userHadLiked);
      // const liked = item?.likes.some((like) => like.userId === user.id);
      setIsLiked(userHadLiked);
      setInitialLiked(true);
    }
  }, [item, user]);

  useEffect(() => {
    if (user && fetchedItem) {
      const myPost = user?.listings?.some(
        (listing) => listing.id === fetchedItem.id,
      );
      setIsMyPost(myPost);
    }
  }, [user, fetchedItem]);

  const fetchItemDetails = async () => {
    try {
      const response = await fetch(
        `${API_URL_DEVICE}/api/post/get_post_id?postId=${item.id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user?.userData?.access_token}`,
          },
        },
      );
      const data = await response.json();
      setFetchedItem(data.listing);
      return data.listing;
    } catch (error) {
      console.error("Error fetching item details:", error);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true); // Show the loading indicator
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) await refreshUser(session);
    } catch (error) {
      console.error("Error refreshing user data:", error);
    } finally {
      setIsRefreshing(false); // Hide the loading indicator
    }
  };

  const latitude = Number(fetchedItem?.latitude);
  const longitude = Number(fetchedItem?.longitude);

  const userLocationGeoJson = useMemo(
    () => ({
      type: "FeatureCollection",
      features:
        Number.isFinite(latitude) && Number.isFinite(longitude)
          ? [
              {
                type: "Feature",
                geometry: {
                  type: "Point",
                  coordinates: [longitude, latitude], // lng, lat
                },
                properties: {},
              },
            ]
          : [],
    }),
    [latitude, longitude],
  );

  if (!fetchedItem) {
    return (
      <View className="flex-1 justify-center items-center bg-card2">
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View
        style={{ width: width, height: height * 0.4 }}
        className="relative flex-1 flex-col py-0 mt-1"
      >
        <View
          style={{ zIndex: 30 }}
          className="flex flex-row items-center px-4 py-2 gap-3 mb-3"
        >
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
            className="text-white text-2xl "
          >
            Details
          </AppText>
        </View>
        {/* <LinearGradient
          // Background Linear Gradient
          colors={[
            "rgba(18,18,18,1)",
            "rgba(0,0,0,0.4)",
            "rgba(0,0,0,0.1)",
            "transparent",
            "transparent",
          ]}
          style={styles.background}
        /> */}
        <View
          style={{ height: 300, width: width, zIndex: 0 }}
          className=" w-full overflow-hidden rounded-lg "
        >
          <FlatList
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
              />
            }
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            horizontal={true}
            pagingEnabled
            data={fetchedItem?.mediaUrls} // array of items
            renderItem={({ item, index }) => (
              <View className="flex items-center justify-center ">
                <Image
                  source={{ uri: item.url }}
                  style={{
                    resizeMode: "cover",
                    height: 300,
                    width: width,
                  }}
                  // className="  z-10"
                />
              </View>
            )} // how each item should look
            keyExtractor={(item) => item.id} // unique key for each item
            // contentContainerStyle={{ gap: 14 }}
            // columnWrapperStyle={{
            //   gap: 14,
            // }}
          />
        </View>

        <DraggableBottomSheet>
          <View
            style={{
              // height: height,
              width: width,
              // borderLeftColor: "#969696",
              // borderRightColor: "#969696",
              // borderTopColor: "#969696",
              // borderLeftWidth: 1,
              // borderRightWidth: 1,
              // borderTopWidth: 1,
              borderTopEndRadius: 30,
              borderTopStartRadius: 30,
              zIndex: 40,
              paddingBottom: 200,
            }}
            className="flex flex-col gap-0 bg-black rounded-xl px-6 py-4"
          >
            <View
              style={{ width: 40, height: 2, backgroundColor: "white" }}
              className="self-center rounded-full mb-4"
            ></View>
            <View className="flex flex-col justify-between gap-2 py-4">
              <View className="flex flex-row justify-between items-center">
                <AppText
                  style={{ fontFamily: "PoppinsSemiBold" }}
                  className="text-money text-5xl "
                >
                  ${fetchedItem?.price}
                </AppText>
                <TouchableOpacity
                  onPress={() => {
                    handleLikeItem(fetchedItem.id, user?.id);
                  }}
                  className="overflow-hidden rounded-lg flex items-center justify-center"
                >
                  {loading ? (
                    <ActivityIndicator size="small" color="#969696" />
                  ) : isLiked ? (
                    <Heart size={30} color="red" strokeWidth={2} fill="red" />
                  ) : (
                    <Heart size={30} color="#969696" strokeWidth={2} />
                  )}
                </TouchableOpacity>
              </View>
              <View className="flex flex-col gap-1">
                <AppText className="text-white text-2xl">
                  {fetchedItem?.title}
                </AppText>
                <View className="flex flex-row items-center gap-1">
                  <MapPin size={18} color="#969696" strokeWidth={2} />
                  <AppText
                    style={{ fontFamily: "PoppinsMedium" }}
                    className="text-location text-lg"
                  >
                    {fetchedItem?.address?.short}
                  </AppText>
                </View>
              </View>
            </View>
            <View
              style={{ width: "100%", height: 1, backgroundColor: "#969696" }}
              className="self-center rounded-full"
            ></View>
            <View className="flex flex-col gap-4 py-4">
              <View className="flex flex-row items-center justify-between gap-1">
                <AppText
                  style={{ fontFamily: "PoppinsSemiBold" }}
                  className="text-location text-lg"
                >
                  Description
                </AppText>
                <ArrowDownLeft size={22} color="#969696" strokeWidth={2.5} />
              </View>

              <AppText
                style={{ fontFamily: "PoppinsRegular" }}
                className="text-white text-md leading-4"
              >
                {fetchedItem?.description}
              </AppText>
              {fetchedItem?.adData?.details && (
                <View className="flex flex-row items-center justify-between gap-1">
                  <AppText
                    style={{ fontFamily: "PoppinsSemiBold" }}
                    className="text-location text-lg"
                  >
                    Details
                  </AppText>
                  <ArrowDownLeft size={22} color="#969696" strokeWidth={2.5} />
                </View>
              )}
              <View className="flex flex-col gap-1">
                {/* Map through details object and display key-value pairs */}
                {fetchedItem?.adData?.details &&
                  Object.entries(fetchedItem.adData.details)
                    .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
                    .map(([key, value], index) => (
                      <View key={index} className="flex flex-row gap-1">
                        <AppText
                          style={{ fontFamily: "PoppinsMedium" }}
                          className="text-white text-sm leading-4"
                        >
                          {key.charAt(0).toUpperCase() + key.slice(1)}:
                        </AppText>

                        <AppText
                          style={{ fontFamily: "PoppinsRegular" }}
                          className="text-white text-sm leading-4"
                        >
                          {value}
                        </AppText>
                      </View>
                    ))}
              </View>

              {/* <AppText
                style={{ fontFamily: "PoppinsSemiBold" }}
                className="text-white text-xl mt-4"
              >
                Posted by
              </AppText> */}
              <TouchableOpacity>
                <View
                  style={{
                    paddingLeft: 12,
                    paddingRight: 16,
                    paddingVertical: 8,
                  }}
                  className="bg-card2 rounded-full flex flex-row items-center mt-4 justify-between "
                >
                  <View className="flex flex-row items-center gap-4">
                    <Image
                      source={{
                        uri:
                          fetchedItem?.user?.avatarUrl ||
                          "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y",
                      }}
                      style={{
                        resizeMode: "cover",
                        height: 60,
                        width: 60,
                      }}
                      className="rounded-full"
                    />
                    <AppText
                      style={{ fontFamily: "PoppinsSemiBold" }}
                      className="text-white text-xl"
                    >
                      {fetchedItem?.user?.authorName}
                    </AppText>
                  </View>
                  <ChevronRight size={24} color="white" strokeWidth={2} />
                </View>
              </TouchableOpacity>
              <AppText
                style={{ fontFamily: "PoppinsSemiBold" }}
                className="text-white text-xl"
              >
                Posted at
              </AppText>
              <View
                style={{ width: "100%", height: 200 }}
                className="rounded-lg relative"
              >
                <MapView
                  style={styles.map}
                  mapStyle="https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json"
                  scrollEnabled={false}
                  zoomEnabled={false}
                  rotateEnabled={false}
                  pitchEnabled={false}
                >
                  <Camera
                    defaultSettings={{
                      centerCoordinate: [longitude, latitude],
                      zoomLevel: 15,
                    }}
                  />
                  <ShapeSource
                    id="user-location-source"
                    shape={userLocationGeoJson}
                  >
                    <CircleLayer
                      id="user-location-bg"
                      style={{
                        circleRadius: 50,
                        circleColor: "rgba(0,123,255,0.2)",
                        circleStrokeColor: "rgba(0,123,255,0.5)",
                        circleStrokeWidth: 2,
                      }}
                    />
                  </ShapeSource>
                </MapView>

                <TouchableOpacity
                  style={{ position: "absolute", bottom: 10, right: 10 }}
                  onPress={() => openInMaps(lat, lng)}
                  className="bg-blue-500 px-4 py-2 rounded-full"
                >
                  <Text className="text-white">Open in Maps</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </DraggableBottomSheet>

        <View
          style={{
            paddingBottom: 40,
            paddingTop: 10,
            borderTopWidth: 1,
            borderTopColor: "#303030",
          }}
          className="absolute -bottom-1 w-full bg-background px-6 flex flex-row justify-between items-center z-50"
        >
          {isMyPost ? (
            <TouchableOpacity
              disabled={statusLoading || fetchedItem?.status === "Sold"}
              style={{ width: width - 48 }}
              onPress={() => handleSoldOut()}
              className={`${statusLoading || fetchedItem?.status === "Sold" ? "bg-gray-500" : "bg-listBut"} py-4 rounded-full items-center justify-center mb-3`}
            >
              {statusLoading ? (
                <ActivityIndicator size="small" color="#969696" />
              ) : (
                <AppText className="text-white text-lg font-medium">
                  {fetchedItem?.status === "Sold" ? "Sold Out" : "Mark as Sold"}
                </AppText>
              )}
            </TouchableOpacity>
          ) : (
            <View className="flex flex-row justify-between w-full">
              <TouchableOpacity
                style={{ width: width - 48 }}
                // style={{ width: (width - 48) / 2 - 4 }}
                onPress={() => {
                  const user = {
                    id: fetchedItem?.user?.id,
                    authorName: fetchedItem?.user?.authorName,
                    avatarUrl: fetchedItem?.user?.avatarUrl,
                  };
                  navigation.navigate("MessageScreen", {
                    receiverId: fetchedItem?.user?.id,
                    user,
                    postId: fetchedItem?.id,
                  });
                }}
                className="bg-listBut py-4 rounded-full items-center justify-center mb-3"
              >
                <AppText className="text-white text-lg font-medium">
                  Chat
                </AppText>
              </TouchableOpacity>
              {/* <TouchableOpacity
                style={{ width: (width - 48) / 2 - 4 }}
                // onPress={() => handleLogin()}
                className="bg-listBut  py-4 rounded-full items-center justify-center mb-3"
              >
                <AppText className="text-white text-lg font-medium">
                  Make Offer
                </AppText>
              </TouchableOpacity> */}
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
