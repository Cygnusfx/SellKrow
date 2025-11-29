import {
  View,
  Text,
  Dimensions,
  Image,
  Touchable,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import React, { useState } from "react";
import AppText from "../components/AppText";
import { MoveLeft, Plus } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function SideButtons({
  title,
  icon,
  index,
  onPress,
  selectedIndex,
}) {
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const newWidth = width * 0.25;
  const newHeight = (newWidth / 4) * 5;

  //   console.log(
  //     selectedIndexInside !== index,
  //     "Selected Index to color Inside SideButtons"
  //   );

  return (
    <View className="flex justify-center items-center gap-0">
      <TouchableWithoutFeedback
        onPress={() => {
          onPress(index);
        }}
      >
        <View
          className={`${selectedIndex === index ? "bg-card2" : ""} items-center justify-center flex flex-col gap-2 `}
          style={{ width: newWidth, height: newHeight }}
        >
          {title === "See all" ? (
            <Plus size={40} color="white" strokeWidth={1.5} />
          ) : (
            <Image source={icon} className="w-12 h-12" />
          )}
          <AppText style={{ width: 80 }} className="text-white text-sm text-center">
            {title}
          </AppText>
        </View>
      </TouchableWithoutFeedback>

      <View
        style={{
          height: 1,
          width: newWidth * 0.8,
          alignSelf: "center",
          backgroundColor: "#808080",
        }}
      ></View>
    </View>
  );
}
