import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  Dimensions,
  TouchableHighlight,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useState } from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { MoveLeft } from "lucide-react-native";
import CarsInfo from "../components/CarsInfo";
import AdInfo from "../components/AdInfo";
import PhoneInfo from "../components/Mobiles/PhoneInfo";
import Accessories from "../components/Mobiles/Accessories";
import Tablets from "../components/Mobiles/Tablets";
import MotorcyclesInfo from "../components/Bikes/MotorcyclesInfo";
import BicyclesInfo from "../components/Bikes/BicyclesInfo";
import GamingInfo from "../components/GamingInfo";
import HouseSale from "../components/Property/HouseSale.js";
import HouseRent from "../components/Property/HouseRent.js";
import LandPlot from "../components/Property/LandPlot.js";
import ShopRent from "../components/Property/ShopRent.js";
import Pg from "../components/Property/Pg.js";
import GuestHouse from "../components/Property/GuestHouse.js";

export default function DetailsScreen({ route }) {
  const { itemData, context } = route.params;
  //console.log("Item Data:", itemData);
  //console.log("Context:", context);
  const navigation = useNavigation();
  const [data, setData] = useState({});
  const [adData, setAdData] = useState({});

  const completeData = {
    ...data,
    adData: {
      ...adData,
      details: { ...data },
      category: context,
      subcategory: itemData.title,
    },
    // subcategory: itemData.title,
    // category: context,
  };
  // console.log("Complete Data:", completeData);
  const isValid = Object.values(completeData).every((value) => value !== "");
  const handleSubmit = () => {
    //console.log("Complete Data Submitted:", completeData);
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="flex-1 flex-col px-4 py-4 gap-4 ">
        <View className="flex flex-row items-center py-2 gap-3">
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            className="overflow-hidden rounded-lg"
          >
            <MoveLeft size={40} color="white" strokeWidth={1.5} />
          </TouchableOpacity>
          <AppText className="text-white text-2xl font-medium">Details</AppText>
        </View>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 70}
          // ↑ adjust this if toolbar/header exists
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ alignItems: "center", paddingBottom: 150 }}
          >
            <View
              style={{ width: "100%" }}
              className="flex flex-col items-center justify-center gap-6"
            >
              {/* CARS */}
              {context === "Cars" && itemData.title === "Cars" && (
                <CarsInfo carDataInfo={setData} />
              )}
              {/* BIKES */}
              {context === "Bikes" && itemData.title === "Motorcycles" && (
                <MotorcyclesInfo motorcyclesDataInfo={setData} />
              )}
              {context === "Bikes" && itemData.title === "Scooters" && (
                <MotorcyclesInfo motorcyclesDataInfo={setData} />
              )}
              {context === "Bikes" && itemData.title === "Bicycles" && (
                <BicyclesInfo bicyclesDataInfo={setData} />
              )}
              {/* Mobiles */}
              {context === "Mobiles" && itemData.title === "Mobile Phones" && (
                <PhoneInfo phoneDataInfo={setData} />
              )}
              {context === "Mobiles" && itemData.title === "Accessories" && (
                <Accessories accessoriesDataInfo={setData} />
              )}
              {context === "Mobiles" && itemData.title === "Tablets" && (
                <Tablets tabletDataInfo={setData} />
              )}
              {/* Gaming */}
              {context === "Gaming" && itemData.title === "Consoles" && (
                <GamingInfo gamingDataInfo={setData} />
              )}
              {/* Property */}
              {context === "Properties" &&
                itemData.title === "For Sale: House & Apartments" && (
                  <HouseSale houseDataInfo={setData} />
                )}
              {context === "Properties" &&
                itemData.title === "For Rent: House & Apartments" && (
                  <HouseRent houseDataInfo={setData} />
                )}
              {context === "Properties" &&
                itemData.title === "Land & Plots" && (
                  <LandPlot landPlotDataInfo={setData} />
                )}
              {context === "Properties" &&
                itemData.title === "For Sale: Shops & Offices" && (
                  <ShopRent shopDataInfo={setData} />
                )}
              {context === "Properties" &&
                itemData.title === "For Rent: Shops & Offices" && (
                  <ShopRent shopDataInfo={setData} />
                )}
              {context === "Properties" && itemData.title === "PG & Hostel" && (
                <Pg pgDataInfo={setData} />
              )}
              {context === "Properties" &&
                itemData.title === "Guest Houses" && (
                  <GuestHouse guestHouseDataInfo={setData} />
                )}
              <AdInfo adDataInfo={setAdData} />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
        <TouchableHighlight
          disabled={!isValid}
          onPress={() => {
            navigation.navigate("ImageScreen", { itemData: completeData });
            handleSubmit();
          }}
          className={`rounded-full mb-5 p-4 ${isValid ? "bg-listBut" : "bg-gray-500"} items-center justify-center absolute bottom-4 left-6 right-6`}
        >
          <AppText className="text-white text-lg font-medium">Next</AppText>
        </TouchableHighlight>
      </View>
    </SafeAreaView>
  );
}
