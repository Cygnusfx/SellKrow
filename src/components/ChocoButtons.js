import {
  View,
  Text,
  Dimensions,
  Image,
  Touchable,
  TouchableHighlight,
} from "react-native";
import AppText from "../components/AppText";
import React, { useState } from "react";
import { MoveLeft, Plus } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function ChocoButtons({ title, icon, index }) {
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const newWidth = width / 4 - 18;

  const handleClick = () => {
    setSelectedIndex(index == selectedIndex ? null : index);
    navigation.navigate("SideCategoryScreen", {
      category: title,
      OutsideIndex: index,
    });
  };

  return (
    <View className="flex justify-center items-center gap-2 mb-4">
      <TouchableHighlight
        onPress={() => {
          handleClick();
        }}
      >
        <View
          className="bg-smallBut rounded-lg items-center justify-center flex"
          style={{ width: newWidth, height: newWidth }}
        >
          {title === "See all" ? (
            <Plus size={40} color="white" strokeWidth={1.5} />
          ) : (
            <Image source={icon} className="w-12 h-12" />
          )}
        </View>
      </TouchableHighlight>
      <AppText className="text-white text-sm">{title}</AppText>
    </View>
  );
}
