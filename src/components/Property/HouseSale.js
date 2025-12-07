import {
  View,
  Text,
  Dimensions,
  ScrollView,
  
} from "react-native";
import React, { useEffect, useState } from "react";
import { Chip, TextInput } from "react-native-paper";
import ModalInfo from "../ModalInfo";
import AppText from "../AppText";

export default function HouseSale({ houseDataInfo }) {
  const { height, width } = Dimensions.get("window");
  const [visible, setVisible] = useState(false);
  const [selectedField, setSelectedField] = useState(null);
  const [transmissionOptions, setTransmissionOptions] = useState(false);
  const [houseData, setHouseData] = useState({
    type: "",
    bhk: "",
    bathrooms: "",
    furnishing: "",
    projectStatus: "",
    listedBy: "",
    area: "",
    carpetArea: "",
    maintainance: "",
    totalFloors: "",
    floorNo: "",
    carParking: "",
    facing: "",
    projectName: "",
  });

  const handleInputChange = (field, value) => {
    // console.log("HANDLE INPUT → FIELD:", field, "VALUE:", value);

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
    houseDataInfo(houseData);
  }, [houseData]);
  return (
    <>
      <ModalInfo
        options={
          selectedField === "type"
            ? [
                "Flats / Apartment",
                "Independent / builder Floors",
                "House & Villa",
                "Farm House",
              ]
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
          selectedField === "type"
            ? "Select Type"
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
            type: "type",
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
        <TextInput
          label="Project Name *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.projectName}
          onChangeText={(text) => handleInputChange("projectName", text)}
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
        {/* <TextInput
          label="Year *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.year}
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
        /> */}
        <TextInput
          label="Type *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.type}
          onChangeText={(text) => handleInputChange("type", text)}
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
                setSelectedField("type");
              }}
            />
          }
        />
        <TextInput
          label="BHK *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.bhk}
          onChangeText={(text) => handleInputChange("bhk", text)}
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
                setSelectedField("bhk");
              }}
            />
          }
        />
        <TextInput
          label="Bathrooms *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.bathrooms}
          onChangeText={(text) => handleInputChange("bathrooms", text)}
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
                setSelectedField("bathrooms");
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
          label="Project Status *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.projectStatus}
          onChangeText={(text) => handleInputChange("projectStatus", text)}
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
                setSelectedField("projectStatus");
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
        {/* <View className="flex flex-col gap-4">
          <AppText className="text-white text-lg">Transmission *</AppText>
          <View className="flex flex-row gap-4">
            <Chip
              onPress={() => {
                setTransmissionOptions("automatic");
                setHouseData({ ...houseData, transmission: "Automatic" });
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
                setHouseData({ ...houseData, transmission: "Manual" });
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
        </View> */}
        <TextInput
          label="Super Buildup area sqft *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.area}
          onChangeText={(text) => handleInputChange("area", text)}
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
          //   right={<TextInput.Affix text="/6" />}
        />
        <TextInput
          label="Carpet Area sqft *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.carpetArea}
          onChangeText={(text) => handleInputChange("carpetArea", text)}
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
          //   right={<TextInput.Affix text="/6" />}
        />
        <TextInput
          label="Maintainance (Monthly) *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.maintainance}
          onChangeText={(text) => handleInputChange("maintainance", text)}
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
          //   right={<TextInput.Affix text="/6" />}
        />
        <TextInput
          label="Total Floors *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.totalFloors}
          onChangeText={(text) => handleInputChange("totalFloors", text)}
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
          //   right={<TextInput.Affix text="/6" />}
        />
        <TextInput
          label="Floor No *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.floorNo}
          onChangeText={(text) => handleInputChange("floorNo", text)}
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
          //   right={<TextInput.Affix text="/6" />}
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
        <TextInput
          label="Facing *"
          mode="flat" // use "outlined" if you prefer a boxed look
          value={houseData.facing}
          onChangeText={(text) => handleInputChange("facing", text)}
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
                setSelectedField("facing");
              }}
            />
          }
        />
      </View>
    </>
  );
}
