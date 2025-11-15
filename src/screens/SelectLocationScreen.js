import {
  View,
  Text,
  TouchableOpacity,
  TouchableHighlight,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRight, LocateFixed, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import * as Location from "expo-location";

export default function SelectLocationScreen({ route }) {
  const { itemData } = route.params;
  const navigation = useNavigation();
  const [isValid, setIsValid] = useState(true);
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  const completeData = {
    ...itemData,
    location: location,
    address: address,
  };
  console.log("Current Location:", location);
  const handleSubmit = () => {
    console.log("Proceeding to Image Selection with Data:", completeData);
  };
  console.log("Item Data in Image Selection Screen:", itemData);

  useEffect(() => {
    handleGetCurrentLocation();
  }, []);
  const handleGetCurrentLocation = async () => {
    try {
      // Request permission
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location access is required.");
        return;
      }
      setLoading(true);
      // Get current position
      let current = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = current.coords;

      let addresses = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (addresses.length > 0) {
        const place = addresses[0];
        setAddress(place);
        console.log(place);
      }
      setLocation({ latitude, longitude });
    } catch (error) {
      console.error("Error fetching location:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} className="flex-1 bg-background">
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
          <Text className="text-white text-3xl font-medium">
            Select Location
          </Text>
        </View>
        <Text className="text-location text-md font-regular">
          Click the button below to use your current location.
        </Text>
        <View className="items-center">
          {loading ? (
            <View
              style={{ width: "100%" }}
              className={`rounded-full px-6 py-4 bg-card2`}
            >
              <ActivityIndicator size="small" color="#007AFF" />
            </View>
          ) : (
            <TouchableHighlight
              style={{ width: "100%" }}
              onPress={handleGetCurrentLocation}
              className={`rounded-full px-6 py-4 bg-card2`}
            >
              <View className="flex flex-row items-center justify-between gap-3">
                <View className="flex flex-row items-center gap-3">
                  <LocateFixed size={24} color="white" strokeWidth={1.2} />
                  <Text className="text-white text-lg font-regular">
                    Use Current Location
                  </Text>
                </View>
                <ChevronRight size={24} color="white" strokeWidth={1.2} />
              </View>
            </TouchableHighlight>
          )}
        </View>
        <View className="flex flex-col gap-1 mt-4">
          <Text className="text-location text-md font-regular">
            Your Current Address:{" "}
          </Text>
          <Text className="text-white text-lg font-regular">
            {address
              ? `${address.name ? address.name + ", " : ""}${address.district ? address.district + ", " : ""}${address.street ? address.street + ", " : ""}${address.city ? address.city + ", " : ""}${address.region ? address.region + ", " : ""}${address.postalCode ? address.postalCode + ", " : ""}${address.country ? address.country : ""}`
              : "No address selected yet."}
          </Text>
        </View>

        {/* Bottom Next Button */}
        <TouchableHighlight
          disabled={!isValid}
          onPress={() => {
            navigation.navigate("UserSelectionScreen", { itemData: completeData });
            
          }}
          className={`rounded-full p-4 ${isValid ? "bg-listBut" : "bg-gray-500"} items-center justify-center absolute bottom-4 left-6 right-6`}
        >
          <Text className="text-white text-lg font-medium">Confirm</Text>
        </TouchableHighlight>
      </View>
    </SafeAreaView>
  );
}
