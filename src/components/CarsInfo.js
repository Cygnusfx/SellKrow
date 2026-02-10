import { View, Text, Dimensions, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { Chip, TextInput } from "react-native-paper";
import ModalInfo from "./ModalInfo";
import AppText from "./AppText";

export default function CarsInfo({ carDataInfo }) {
  const { height, width } = Dimensions.get("window");
  const [visible, setVisible] = useState(false);
  const [selectedField, setSelectedField] = useState(null);
  const [transmissionOptions, setTransmissionOptions] = useState(false);
  const [brandInput, setBrandInput] = useState("");
  const [carData, setCarData] = useState({
    brand: "",
    model: "",
    variant: "",
    year: "",
    fuel: "",
    transmission: "",
    driven: "",
    owners: "",
  });

  const handleInputChange = (field, value) => {
    if (field === "driven" && value.length > 6) return;
    if (field === "year" && value.length > 4) return;

    if (field === "brand") {
      setBrandInput(value); // 🔹 keep raw text exactly as typed

      const [brand = "", model = "", variant = ""] = value
        .split("/")
        .slice(0, 3)
        .map((item) => item.trim());

      setCarData((prev) => ({
        ...prev,
        brand,
        model,
        variant,
      }));
      return;
    }

    setCarData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  useEffect(() => {
    carDataInfo(carData);
  }, [carData]);
  return (
    <>
      <ModalInfo
        options={
          selectedField === "fuel"
            ? ["Petrol", "Diesel", "LPG", "Electric", "CNG & Hybrid"]
            : ["1st", "2nd", "3rd", "4th", "4+"]
        }
        selectedField={
          selectedField === "fuel" ? "Select Fuel Type" : "Select No. of Owners"
        }
        visible={visible}
        setVisible={setVisible}
        setModalData={(data) =>
          handleInputChange(selectedField === "fuel" ? "fuel" : "owners", data)
        }
      />

      <View
        style={{ width: "100%" }}
        className="flex flex-col justify-center gap-6"
      >
        <TextInput
          label="Brand/Model/Variant *"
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
          value={carData.year}
          onChangeText={(text) => handleInputChange("year", text)}
          keyboardType="numeric"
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
          value={carData.fuel}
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
                setSelectedField("fuel");
              }}
            />
          }
        />
        <View className="flex flex-col gap-4">
          <AppText className="text-white text-lg">Transmission *</AppText>
          <View className="flex flex-row gap-4">
            <Chip
              onPress={() => {
                setTransmissionOptions("automatic");
                setCarData({ ...carData, transmission: "Automatic" });
              }}
              style={{
                backgroundColor: "#2f2f2f",
                padding: 8,
                width: width * 0.4,
                borderRadius: 50,
              }}
              selected={transmissionOptions === "automatic"}
              selectedColor="white"
              textStyle={{ color: "white", fontSize: 16 }}
            >
              Automatic
            </Chip>
            <Chip
              onPress={() => {
                setTransmissionOptions("manual");
                setCarData({ ...carData, transmission: "Manual" });
              }}
              style={{
                backgroundColor: "#2f2f2f",
                padding: 8,
                width: width * 0.4,
                borderRadius: 50,
              }}
              selected={transmissionOptions === "manual"}
              selectedColor="white"
              textStyle={{ color: "white", fontSize: 16 }}
            >
              Manual
            </Chip>
          </View>
        </View>
        <TextInput
          label="KM driven *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={carData.driven}
          onChangeText={(text) => handleInputChange("driven", text)}
          keyboardType="numeric"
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
        <TextInput
          label="No. of owners *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={carData.owners}
          onChangeText={(text) => handleInputChange("owners", text)}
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
                setSelectedField("owners");
              }}
            />
          }
        />
      </View>
    </>
  );
}
