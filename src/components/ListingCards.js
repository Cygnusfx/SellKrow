import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import React from "react";
import {
  Calendar,
  ChevronRight,
  EllipsisVertical,
  Eye,
  Heart,
  MapPin,
  Pen,
} from "lucide-react-native";
import AppText from "../components/AppText";

export function formatReadableDate(isoDate) {
  const date = new Date(isoDate);

  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "short" });
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
}

export default function ListingCards({ item }) {
  const { width, height } = Dimensions.get("window");
  const newWidth = width * 0.37;
  const newHeight = (newWidth * 4) / 5;
  return (
    <View className="flex flex-col gap-3 p-3 bg-card2 rounded-xl">
      <View className="flex flex-row gap-4 items-center">
        <View
          style={{ width: newWidth, height: newHeight }}
          className="bg-smallBut rounded-xl "
        ></View>
        <View
          style={{ height: newHeight, width: width * 0.42 }}
          className="flex flex-col justify-between"
        >
          <View className="flex flex-col gap-2">
            <View className="flex flex-row justify-between items-center">
              <View className="flex flex-row items-baseline">
                <AppText className="text-money text-3xl  ">
                  ₹{item?.price}
                </AppText>
                {/* <AppText className="text-money text-md font-bold">/day</AppText> */}
              </View>
              <View className="flex justify-center items-center p-2 bg-interactButton rounded-xl border border-stroke">
                <EllipsisVertical size={14} color="white" strokeWidth={1.5} />
              </View>
            </View>
            <View className="flex flex-col">
              <AppText className="text-white text-md leading-5">
                {item?.title}
              </AppText>
              {/* <AppText className="text-white text-md leading-5">2024-10000km</AppText> */}
            </View>
          </View>
          <View className="flex flex-row items-center gap-3">
            <View className="flex flex-row items-center gap-1">
              <Eye size={14} color="white" strokeWidth={1.5} />
              <AppText className="text-white text-md mt-1">
                : {item?.views?.length}
              </AppText>
            </View>
            <View
              style={{ height: 14, width: 2, backgroundColor: "#808080" }}
            ></View>
            <View className="flex flex-row items-center gap-1">
              <Heart size={14} color="white" strokeWidth={1.5} />
              <AppText className="text-white text-md mt-1">
                : {item?.likes?.length}
              </AppText>
            </View>
          </View>
        </View>
      </View>
      <View style={{ height: 1, backgroundColor: "#808080" }}></View>
      <View className="flex flex-row items-center gap-2">
        <Calendar size={22} color="white" strokeWidth={1.5} />
        <AppText className="text-white text-md mt-1">
          {formatReadableDate(item?.startingDate)} -{" "}
          {formatReadableDate(item?.endingDate)}
        </AppText>
        <View className="flex flex-row items-center gap-2 ml-auto px-4 py-0 bg-card rounded-full">
          <AppText className="text-green-400 text-md mt-1">{item.status}</AppText>
        </View>
      </View>
    </View>
  );
}
