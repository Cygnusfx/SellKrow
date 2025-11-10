import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  Dimensions,
  TouchableHighlight,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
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

export default function DetailsScreen({ route }) {
  const { itemData, context } = route.params;
  console.log("Item Data:", itemData);
  console.log("Context:", context);
  const navigation = useNavigation();
  const [data, setData] = useState({});
  const [adData, setAdData] = useState({});

  const completeData = { ...data, ...adData };
  const isValid = Object.values(completeData).every((value) => value !== "");
  const handleSubmit = () => {
    console.log("Complete Data Submitted:", completeData);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 flex-col px-6 py-4 gap-4 ">
        <View className="flex flex-row items-center py-2 gap-3">
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            className="overflow-hidden rounded-lg"
          >
            <MoveLeft size={40} color="white" strokeWidth={1.5} />
          </TouchableOpacity>
          <Text className="text-white text-3xl font-medium">Details</Text>
        </View>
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
            <AdInfo adDataInfo={setAdData} />
          </View>
        </ScrollView>
        <TouchableHighlight
          disabled={!isValid}
          onPress={() => {
            // navigation.navigate("PreviewAd", { itemData: itemData });
            handleSubmit();
          }}
          className={`rounded-xl p-4 ${isValid ? "bg-listBut" : "bg-gray-500"} items-center justify-center absolute bottom-4 left-6 right-6`}
        >
          <Text className="text-white text-xl font-medium">Preview Ad</Text>
        </TouchableHighlight>
      </View>
    </SafeAreaView>
  );
}
