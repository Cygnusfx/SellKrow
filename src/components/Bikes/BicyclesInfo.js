import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import ModalInfo from "../ModalInfo";
import { TextInput } from "react-native-paper";

export default function BicyclesInfo({ bicyclesDataInfo }) {
  const [visible, setVisible] = useState(false);
  const [bicyclesData, setBicyclesData] = useState({
    brand: "",
  });

  const handleInputChange = (field, value) => {
    setBicyclesData({ ...bicyclesData, [field]: value });
  };

  useEffect(() => {
    bicyclesDataInfo(bicyclesData);
  }, [bicyclesData]);
  const options = [
    "Andrenix",
    "Atlas",
    "BSA",
    "BTwin",
    "Firefox",
    "G Sports",
    "Giant",
    "Hero",
    "HRX",
    "Hercules",
    "Montra",
    "Ninety One",
    "Scott",
    "Trek",
    "Triban",
    "Vector 91",
    "Yamaha",
    "Others",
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
          value={bicyclesData.brand}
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
