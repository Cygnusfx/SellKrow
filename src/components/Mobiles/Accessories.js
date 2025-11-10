import { View, Text, Dimensions } from "react-native";
import React, { useEffect, useState } from "react";
import { Chip, TextInput } from "react-native-paper";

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
      {/* <ModalInfo
        options={options}
        selectedField={"Select Brand"}
        visible={visible}
        setVisible={setVisible}
        setModalData={(data) => handleInputChange("brand", data)}
      /> */}
      <View
        style={{ width: "100%" }}
        className="flex flex-col justify-center gap-6"
      >
        <View className="flex flex-col gap-4">
          <Text className="text-white text-lg">Type *</Text>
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
        {/* <TextInput
          label="Brand/Model/Variant *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={phoneData.brand}
          onChangeText={(text) => handleInputChange("brand", text)}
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
          // right={
          //   <TextInput.Icon
          //     icon="menu-down"
          //     onPress={() => {
          //       setVisible(true);
          //     }}
          //   />
          // }
        /> */}
      </View>
    </>
  );
}
