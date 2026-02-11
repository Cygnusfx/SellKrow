import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Image,
} from "react-native";
import React from "react";
import {
  Calendar,
  ChevronRight,
  EllipsisVertical,
  Eye,
  Heart,
  MapPin,
  Pen,
  Pin,
} from "lucide-react-native";
import AppText from "../components/AppText";
import { useNavigation } from "@react-navigation/native";

export function formatReadableDate(isoDate) {
  const date = new Date(isoDate);

  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "short" });
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
}

export default function ListingCards({
  item,
  context,
  onClose,
  setVisible,
  setSelectedItem,
}) {
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const newWidth = width * 0.37;
  const newHeight = (newWidth * 4) / 5;
  // console.log("ListingCards Item:", item);
  return (
    // <TouchableWithoutFeedback
    //   onPress={() => {
    //     navigation.navigate("ListingDetailScreen", { item: item.id });
    //   }}
    // >
    <View className="flex flex-col gap-3 p-3 bg-card2 rounded-xl">
      <View className="flex flex-row gap-4 items-center">
        <TouchableWithoutFeedback
          onPress={() => {
            if (onClose) {
              onClose();
            }
            navigation.navigate("ListingDetailScreen", { item: item });
          }}
        >
          <View
            style={{ width: newWidth, height: newHeight }}
            className=" rounded-xl overflow-hidden"
          >
            <Image
              source={{ uri: item?.mediaUrls?.[0]?.url }}
              style={{
                resizeMode: "cover",
                height: newHeight,
                width: newWidth,
              }}
              className="rounded-xl "
            />
          </View>
        </TouchableWithoutFeedback>
        <View
          style={{ height: newHeight, width: newWidth * 1.2 }}
          className="flex flex-col justify-between"
        >
          <View className=" flex flex-col gap-2">
            <View className="flex flex-row justify-between items-center">
              <View className="flex flex-row items-baseline">
                <AppText className="text-money text-3xl  ">
                  ₹{item?.price}
                </AppText>
                {/* <AppText className="text-money text-md font-bold">/day</AppText> */}
              </View>
              {context === "listing" ? (
                <TouchableOpacity
                  onPress={() => {
                    setVisible(true);
                    setSelectedItem(item.id);
                  }}
                >
                  <View className="flex justify-center items-center p-2 bg-interactButton rounded-xl border border-stroke">
                    <EllipsisVertical
                      size={14}
                      color="white"
                      strokeWidth={1.5}
                    />
                  </View>
                </TouchableOpacity>
              ) : null}
              {/* <View
                style={{ width: 100, zIndex: 20 }}
                className="flex bg-black p-3 absolute -bottom-16 right-1 rounded-lg "
              >
                <TouchableOpacity className="flex flex-row items-center gap-2">
                  <AppText className="text-red-500 text-md">Delete</AppText>
                </TouchableOpacity>
              </View> */}
            </View>
            <View className="flex flex-col">
              <AppText className="text-white text-md leading-5">
                {item?.title}
              </AppText>
              {/* <AppText className="text-white text-md leading-5">2024-10000km</AppText> */}
            </View>
          </View>
          {context === "listing" ? (
            <View className="flex flex-row items-center gap-3">
              {/* <View className="flex flex-row items-center gap-1">
                <Eye size={14} color="white" strokeWidth={1.5} />
                <AppText className="text-white text-md mt-1">
                  : {item?.views?.length}
                </AppText>
              </View> */}
              {/* <View
                style={{ height: 14, width: 2, backgroundColor: "#808080" }}
              ></View> */}
              <View className="flex flex-row items-center gap-1">
                <Heart size={14} color="white" strokeWidth={1.5} />
                <AppText className="text-white text-md mt-1">
                  : {item?.likes?.length}
                </AppText>
              </View>
            </View>
          ) : (
            <View className="flex flex-row items-center gap-3">
              <View className="flex flex-row items-center gap-1">
                <MapPin size={14} color="white" strokeWidth={1.5} />
                <AppText className="text-white text-xs">
                  {item?.address?.short}
                </AppText>
              </View>
            </View>
          )}
        </View>
      </View>
      {context === "listing" ? (
        <View style={{ height: 1, backgroundColor: "#808080" }}></View>
      ) : null}
      {context === "listing" ? (
        <View className="flex flex-row items-center gap-2">
          <Calendar size={22} color="white" strokeWidth={1.5} />
          <AppText className="text-white text-md mt-1">
            {formatReadableDate(item?.startingDate)} -{" "}
            {formatReadableDate(item?.endingDate)}
          </AppText>
          <View className="flex flex-row items-center gap-2 ml-auto px-4 py-0 bg-card rounded-full">
            <AppText
              className={`${item.status === "Expired" ? "text-red-400" : item.status === "Sold" ? "text-blue-400" : "text-green-400"} text-md mt-1`}
            >
              {item.status}
            </AppText>
          </View>
        </View>
      ) : null}
    </View>
    // </TouchableWithoutFeedback>
  );
}
