import { View, Text, Dimensions } from "react-native";
import React, { useEffect, useState } from "react";
import { TextInput } from "react-native-paper";
import ModalInfo from "../components/ModalInfo";

export default function GamingInfo({ gamingDataInfo }) {
  const { height, width } = Dimensions.get("window");
  const [visible, setVisible] = useState(false);
  const [selectedField, setSelectedField] = useState(null);
  const [gamingData, setGamingData] = useState({
    brand: "",
  });

  const handleInputChange = (field, value) => {
    setGamingData({ ...gamingData, [field]: value});
  };

  useEffect(() => {
    gamingDataInfo(gamingData);
  }, [gamingData]);
  const options = [
    "PlayStation",
    "Xbox",
    "Nintendo",
    "Steam Deck",
    "Rog Ally",
    "Other",
  ];
  return (
    <>
      <ModalInfo
        options={options}
        selectedField={"Select Brand"}
        visible={visible}
        setVisible={setVisible}
        setModalData={(data) => handleInputChange("brand", data)}
      />
      <View
        style={{ width: "100%" }}
        className="flex flex-col justify-center gap-6"
      >
        <TextInput
          label="Brand *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={gamingData.brand}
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
          right={
            <TextInput.Icon
              icon="menu-down"
              onPress={() => {
                setVisible(true);
              }}
            />
          }
        />
      </View>
    </>
  );
}
