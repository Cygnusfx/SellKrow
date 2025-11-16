import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import { TextInput } from "react-native-paper";
import AppText from "../components/AppText";

export default function AdInfo({ adDataInfo }) {
  const [adData, setAdData] = useState({
    adTitle: "",
    description: "",
  });

  const handleInputChange = (field, value) => {
    setAdData({ ...adData, [field]: value });
  };
  useEffect(() => {
    adDataInfo(adData);
  }, [adData]);
  return (
    <View style={{ width: "100%" }} className="flex flex-col gap-6">
      <AppText className="text-white mt-2">Your Listing Details*</AppText>
      <TextInput
        label="List title..."
        mode="flat" // use "outlined" if you prefer a boxed look
        value={adData.adTitle}
        onChangeText={(text) => handleInputChange("adTitle", text)}
        numberOfLines={1}
        textColor="#ffffff"
        style={{
          backgroundColor: "transparent", // removes Paper's default background
          fontSize: 18,
          color: "#fff",
          width: "100%",
        }}
        theme={{
          colors: {
            primary: "#808080", // underline color when focused
            onSurfaceVariant: "gray", // label/placeholder color
            surfaceVariant: "#808080",
          },
        }}
        underlineColor="#808080" // underline color when not focused
        activeUnderlineColor="#808080" // underline color when focused
      />
      <TextInput
        label="Describe what you are selling..."
        mode="flat" // use "outlined" if you prefer a boxed look
        value={adData.description}
        onChangeText={(text) => handleInputChange("description", text)}
        numberOfLines={3}
        multiline={true}
        textColor="#ffffff"
        style={{
          backgroundColor: "transparent", // removes Paper's default background
          fontSize: 18,
          color: "#fff",
          width: "100%",
        }}
        theme={{
          colors: {
            primary: "#808080", // underline color when focused
            onSurfaceVariant: "gray", // label/placeholder color
            surfaceVariant: "#808080",
          },
        }}
        underlineColor="#808080" // underline color when not focused
        activeUnderlineColor="#808080" // underline color when focused
      />
    </View>
  );
}
