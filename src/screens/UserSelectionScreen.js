import {
  View,
  Text,
  TouchableOpacity,
  TouchableHighlight,
  TextInput,
  Dimensions,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { IndianRupee, MoveLeft, Pen } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { API_URL_DEVICE } from "@env";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../context/Supabase";

export default function UserSelectionScreen({ route }) {
  const { itemData } = route.params;
  console.log("Item Data in UserSelectionScreen:", itemData);
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const { user, refreshUser } = useAuth();
  const [isValid, setIsValid] = React.useState(true); // Assume validation is done elsewhere
  const adData = {};
  console.log("User in UserSelectionScreen:", user);
  const currentDate = new Date().toISOString();
  const nextMonthDate = new Date();
  const nextMonthDateFromNow = nextMonthDate.setMonth(
    new Date().getMonth() + 1
  );
  const nextMonthDateISO = new Date(nextMonthDateFromNow).toISOString();

  const address = `${itemData.address.name ? itemData.address.name + ", " : ""}${itemData.address.district ? itemData.address.district + ", " : ""}${itemData.address.street ? itemData.address.street + ", " : ""}${itemData.address.city ? itemData.address.city + ", " : ""}${itemData.address.region ? itemData.address.region + ", " : ""}${itemData.address.postalCode ? itemData.address.postalCode + ", " : ""}${itemData.address.country ? itemData.address.country : ""}`;
  const handleSubmit = async () => {
    console.log("Proceeding to submit with Data:", itemData);
    try {
      const response = await fetch(`${API_URL_DEVICE}/api/post/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          title: itemData.adData.adTitle,
          description: itemData.adData.description,
          mediaUrls: null,
          adData: itemData.adData,
          price: parseInt(itemData.price),
          latitude: `${itemData.location.latitude}`,
          longitude: `${itemData.location.longitude}`,
          address: address,
          startingDate: currentDate,
          endingDate: nextMonthDateISO,
          userId: user.id,
        }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      if (response.status === 201) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Layout", params: { screen: "HomeScreen" } }],
        });
      }
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) await refreshUser(session);
    } catch (error) {
      console.error("Error submitting data:", error);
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
          <AppText
            style={{ fontFamily: "PoppinsMedium" }}
            className="text-white text-2xl"
          >
            User Details
          </AppText>
        </View>
        <AppText
          style={{ fontFamily: "PoppinsMedium" }}
          className="text-location text-md leading-5"
        >
          Check and confirm your user details before proceeding.
        </AppText>
        <View
          //   style={{ width: width * 0.9 }}
          className="flex flex-row items-center gap-6 py-4"
        >
          <View
            style={{ width: width * 0.25, height: width * 0.25 }}
            className="bg-smallBut rounded-full "
          ></View>
          <View style={{ width: width * 0.6 }} className="flex flex-col gap-1">
            <View className="flex flex-row justify-between items-center">
              <AppText
                style={{ fontFamily: "PoppinsMedium" }}
                className="text-white text-2xl"
              >
                {user?.authorName}
              </AppText>
              {/* <View className="flex justify-center items-center p-2 bg-interactButton rounded-xl border border-stroke">
                <Pen size={18} color="white" strokeWidth={1.5} />
              </View> */}
            </View>
            <AppText
              style={{ width: width * 0.5, fontFamily: "PoppinsMedium" }}
              className="text-location text-lg leading-5"
            >
              Describe what you are selling...
            </AppText>
          </View>
        </View>

        <TouchableHighlight
          disabled={!isValid}
          onPress={() => {
            handleSubmit();
          }}
          className={`rounded-full p-4 ${isValid ? "bg-listBut" : "bg-gray-500"} items-center justify-center absolute bottom-4 left-6 right-6`}
        >
          <Text style={{ fontFamily: "PoppinsMedium" }} className="text-white text-lg">Post It!</Text>
        </TouchableHighlight>
      </View>
    </SafeAreaView>
  );
}
