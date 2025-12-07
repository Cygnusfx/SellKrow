import { View, Text, Dimensions, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { Chip, TextInput } from "react-native-paper";
import ModalInfo from "../ModalInfo";
import AppText from "../AppText";

export default function Pg({ pgDataInfo }) {
  const { height, width } = Dimensions.get("window");
  const [visible, setVisible] = useState(false);
  const [selectedField, setSelectedField] = useState(null);
  const [bachelorsOptions, setBachelorsOptions] = useState(false);
  const [houseData, setHouseData] = useState({
    subtype: "",
    listedBy: "",
    furnishing: "",
    carParking: "",
    mealIncluded: "",
  });

  const handleInputChange = (field, value) => {
    // if (field === "driven") {
    //   // Limit to 6 characters for KM driven
    //   if (value.length > 6) return;
    // }
    // if (field === "year") {
    //   // Limit to 4 characters for year
    //   if (value.length > 4) return;
    // }
    setHouseData({ ...houseData, [field]: value });
  };

  useEffect(() => {
    pgDataInfo(houseData);
  }, [houseData]);
  return (
    <>
      <ModalInfo
        options={
          selectedField === "subtype"
            ? ["PG", "Roommate"]
            : selectedField === "bhk"
              ? ["1", "2", "3", "4", "4+"]
              : selectedField === "bathrooms"
                ? ["1", "2", "3", "4", "4+"]
                : selectedField === "furnishing"
                  ? ["Furnished", "Semi-Furnished", "Unfurnished"]
                  : selectedField === "projectStatus"
                    ? ["New Launch", "Ready to Move", "Under Construction"]
                    : selectedField === "listedBy"
                      ? ["Owner", "Dealer", "Builder"]
                      : selectedField === "carParking"
                        ? ["0", "1", "2", "3", "3+"]
                        : selectedField === "facing"
                          ? [
                              "North",
                              "South",
                              "East",
                              "West",
                              "North-East",
                              "North-West",
                              "South-East",
                              "South-West",
                            ]
                          : null
        }
        selectedField={
          selectedField === "subtype"
            ? "Select Subtype"
            : selectedField === "bhk"
              ? "Select BHK"
              : selectedField === "bathrooms"
                ? "Select Bathrooms"
                : selectedField === "furnishing"
                  ? "Select Furnishing"
                  : selectedField === "projectStatus"
                    ? "Select Project Status"
                    : selectedField === "listedBy"
                      ? "Select Listed By"
                      : selectedField === "carParking"
                        ? "Select Car Parking"
                        : selectedField === "facing"
                          ? "Select Facing"
                          : null
        }
        visible={visible}
        setVisible={setVisible}
        setModalData={(data) => {
          if (!data) return; // ⛔ ignore null or empty selection
          const fieldMap = {
            subtype: "subtype",
            bhk: "bhk",
            bathrooms: "bathrooms",
            furnishing: "furnishing",
            projectStatus: "projectStatus",
            listedBy: "listedBy",
            carParking: "carParking",
            facing: "facing",
          };

          const field = fieldMap[selectedField];

          if (field) {
            handleInputChange(field, data);
          }
        }}
      />

      <View
        style={{ width: "100%" }}
        className="flex flex-col justify-center gap-6"
      >
        <View className="flex flex-col gap-4">
          <AppText className="text-white text-lg">Meals Included *</AppText>
          <View className="flex flex-row gap-4">
            <Chip
              onPress={() => {
                setBachelorsOptions("yes");
                setHouseData({ ...houseData, mealIncluded: "Yes" });
              }}
              style={{
                backgroundColor: "#2f2f2f",
                padding: 8,
                width: width * 0.4,
                borderRadius: 50,
              }}
              selected={bachelorsOptions === "yes"}
              selectedColor="white"
              textStyle={{ color: "white", fontSize: 16 }}
            >
              Yes
            </Chip>
            <Chip
              onPress={() => {
                setBachelorsOptions("no");
                setHouseData({ ...houseData, mealIncluded: "No" });
              }}
              style={{
                backgroundColor: "#2f2f2f",
                padding: 8,
                width: width * 0.4,
                borderRadius: 50,
              }}
              selected={bachelorsOptions === "no"}
              selectedColor="white"
              textStyle={{ color: "white", fontSize: 16 }}
            >
              No
            </Chip>
          </View>
        </View>

        <TextInput
          label="Subtype *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.subtype}
          onChangeText={(text) => handleInputChange("subtype", text)}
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
                setSelectedField("subtype");
              }}
            />
          }
        />

        <TextInput
          label="Listed By *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.listedBy}
          onChangeText={(text) => handleInputChange("listedBy", text)}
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
                setSelectedField("listedBy");
              }}
            />
          }
        />

        <TextInput
          label="Furnishing *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.furnishing}
          onChangeText={(text) => handleInputChange("furnishing", text)}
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
                setSelectedField("furnishing");
              }}
            />
          }
        />
        <TextInput
          label="Car Parking *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.carParking}
          onChangeText={(text) => handleInputChange("carParking", text)}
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
                setSelectedField("carParking");
              }}
            />
          }
        />
      </View>
    </>
  );
}
