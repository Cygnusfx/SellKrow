import { View, Text, Dimensions } from "react-native";
import React, { useEffect, useState } from "react";
import { Chip, TextInput } from "react-native-paper";
import AppText from "../../components/AppText";

export default function Accessories({ accessoriesDataInfo }) {
  const { height, width } = Dimensions.get("window");
  const [options, setOptions] = React.useState(null);
  const [accessoriesData, setAccessoriesData] = useState({
    type: "",
  });

  const handleInputChange = (field, value) => {
    setAccessoriesData({ ...accessoriesData, [field]: value });
  };

  useEffect(() => {
    accessoriesDataInfo(accessoriesData);
  }, [accessoriesData]);
  return (
    <>
      <View
        style={{ width: "100%" }}
        className="flex flex-col justify-center gap-6"
      >
        <View className="flex flex-col gap-4">
          <AppText className="text-white text-lg">Type *</AppText>
          <View className="flex flex-row gap-4">
            <Chip
              onPress={() => {
                setOptions("Mobiles");
                setAccessoriesData({
                  ...accessoriesData,
                  type: "Mobiles",
                });
              }}
              style={{
                backgroundColor: "#2f2f2f",
                padding: 8,
                width: width * 0.4,
                borderRadius: 50,
              }}
              selected={options === "Mobiles"}
              selectedColor="white"
              textStyle={{ color: "white", fontSize: 16 }}
            >
              Mobiles
            </Chip>
            <Chip
              onPress={() => {
                setOptions("Tablets");
                setAccessoriesData({
                  ...accessoriesData,
                  type: "Tablets",
                });
              }}
              style={{
                backgroundColor: "#2f2f2f",
                padding: 8,
                width: width * 0.4,
                borderRadius: 50,
              }}
              selected={options === "Tablets"}
              selectedColor="white"
              textStyle={{ color: "white", fontSize: 16 }}
            >
              Tablets
            </Chip>
          </View>
        </View>
        
      </View>
    </>
  );
}
