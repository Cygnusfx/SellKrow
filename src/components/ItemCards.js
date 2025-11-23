import { View, Dimensions, Image, TouchableWithoutFeedback } from "react-native";
import AppText from "../components/AppText";
import React from "react";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import { useNavigation } from "@react-navigation/native";

export default function ItemCards({ item }) {
  const navigation = useNavigation();
  const { height, width } = Dimensions.get("window");
  // console.log('Item:', item);
  const cardWidth = width * 0.45;
  const newHeight = (cardWidth / 4) * 6;
  return (
    <TouchableWithoutFeedback
      onPress={() => {
        navigation.navigate("ListingDetailScreen", { item: item });
      }}
    >
      <View
        style={{ height: newHeight, width: cardWidth }}
        className="flex flex-col bg-card rounded-lg overflow-hidden"
      >
        <View style={{ height: newHeight / 1.9 }} className="bg-black">
          <Image
            source={{ uri: item?.mediaUrls?.[0]?.url }}
            style={{
              resizeMode: "cover",
              height: newHeight / 1.9,
              width: cardWidth,
            }}
          />
        </View>
        <View
          style={{ height: newHeight - newHeight / 1.9 }}
          className="px-4 py-3 flex flex-col justify-between"
        >
          <View className="flex flex-col gap-0">
            <AppText
              style={{ fontFamily: "PoppinsSemiBold" }}
              className="text-money text-3xl"
            >
              ₹{item?.price}
            </AppText>
            {/* <AppText
            style={{ fontFamily: "PoppinsSemiBold" }}
            className="text-money text-md"
          >
            /day
          </AppText> */}
            <View>
              <AppText
                style={{ fontFamily: "PoppinsMedium" }}
                className="text-white text-sm leading-5"
              >
                {item?.title}
              </AppText>
              {/* <AppText
              style={{ fontFamily: "PoppinsMedium" }}
              className="text-white text-md leading-5"
            >
              2024-10000km
            </AppText> */}
            </View>
          </View>
          <View className="flex flex-row items-center gap-1">
            <SimpleLineIcons name="location-pin" size={14} color="#969696" />
            <AppText
              style={{ fontFamily: "PoppinsMedium" }}
              className="text-location text-xs"
            >
              {item?.address?.short}
            </AppText>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
