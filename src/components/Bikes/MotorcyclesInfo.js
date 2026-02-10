import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import ModalInfo from "../ModalInfo";
import { TextInput } from "react-native-paper";

export default function MotorcyclesInfo({ motorcyclesDataInfo }) {
  const [visible, setVisible] = useState(false);
  const [brandInput, setBrandInput] = useState("");
  const [MotorcyclesData, setMotorcyclesData] = useState({
    brand: "",
    model: "",
    year: "",
    fuel: "",
    driven: "",
  });

  const handleInputChange = (field, value) => {
    if (field === "driven") {
      // Limit to 6 characters for KM driven
      if (value.length > 6) return;
    }
    if (field === "year") {
      // Limit to 4 characters for year
      if (value.length > 4) return;
    }

    if (field === "brand") {
      setBrandInput(value); // 🔹 keep raw text exactly as typed

      const [brand = "", model = ""] = value
        .split("/")
        .slice(0, 2)
        .map((item) => item.trim());

      setMotorcyclesData((prev) => ({
        ...prev,
        brand,
        model,
      }));
      return;
    }
    setMotorcyclesData({ ...MotorcyclesData, [field]: value });
  };

  useEffect(() => {
    motorcyclesDataInfo(MotorcyclesData);
  }, [MotorcyclesData]);
  const options = ["Petrol", "Electric", "CNG", "Hybrid", "Others"];
  return (
    <>
      <ModalInfo
        options={options}
        selectedField={"Select Fuel Type"}
        visible={visible}
        setVisible={setVisible}
        setModalData={(data) => handleInputChange("fuel", data)}
      />
      <View
        style={{ width: "100%" }}
        className="flex flex-col justify-center gap-6"
      >
        <TextInput
          label="Brand/Model *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={brandInput}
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
        />
        <TextInput
          label="Year *"
          mode="flat" // use "outlined" if you prefer a boxed look
          keyboardType="numeric"
          value={MotorcyclesData.year}
          onChangeText={(text) => handleInputChange("year", text)}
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
          right={<TextInput.Affix text="/4" />}
        />
        <TextInput
          label="Fuel *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={MotorcyclesData.fuel}
          onChangeText={(text) => handleInputChange("fuel", text)}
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
        <TextInput
          label="KM Driven *"
          mode="flat" // use "outlined" if you prefer a boxed look
          keyboardType="numeric"
          value={MotorcyclesData.driven}
          onChangeText={(text) => handleInputChange("driven", text)}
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
          right={<TextInput.Affix text="/6" />}
        />
      </View>
    </>
  );
}
