import {
  View,
  Text,
  TouchableOpacity,
  TouchableHighlight,
  TextInput,
  Dimensions,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { IndianRupee, MoveLeft, Pen } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
// import { API_URL_DEVICE } from "@env";

export default function UserSelectionScreen({ route }) {
  const { itemData } = route.params;
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const [isValid, setIsValid] = React.useState(true); // Assume validation is done elsewhere
  const adData = {};

  const handleSubmit = async () => {
    console.log("Proceeding to submit with Data:", itemData);
    try {
      const response = await fetch(
        `http://192.168.29.223:5000/api/post/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // authorization: `Bearer ${user.token}`,
          },
          body: JSON.stringify({
            title: itemData.title,
            description: itemData.description,
            mediaUrls: null,
            adData: itemData.adData,
            price: parseInt(itemData.price),
            latitude: null,
            longitude: null,
            address: null,
            startingDate: null,
            endingDate: null,
            userId: "cmhx7eyme0000uyn0b98dq57s",
          }),
        }
      );
    } catch (error) {
      console.error("Error submitting data:", error);
    }
    // navigation.reset({
    //   index: 0,
    //   routes: [{ name: "Layout", params: { screen: "HomeScreen" } }],
    // });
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
          <Text className="text-white text-3xl font-medium">User Details</Text>
        </View>
        <Text className="text-location text-md font-regular">
          Check and confirm your user details before proceeding.
        </Text>
        <View
          //   style={{ width: width * 0.9 }}
          className="flex flex-row items-center gap-6 py-4"
        >
          <View
            style={{ width: width * 0.25, height: width * 0.25 }}
            className="bg-smallBut rounded-full "
          ></View>
          <View style={{ width: width * 0.6 }} className="flex flex-col">
            <View className="flex flex-row justify-between items-center">
              <Text className="text-white text-2xl font-regular">John Doe</Text>
              {/* <View className="flex justify-center items-center p-2 bg-interactButton rounded-xl border border-stroke">
                <Pen size={18} color="white" strokeWidth={1.5} />
              </View> */}
            </View>
            <Text
              style={{ width: width * 0.5 }}
              className="text-location text-lg font-regular leading-6"
            >
              Describe what you are selling...
            </Text>
          </View>
        </View>

        <TouchableHighlight
          disabled={!isValid}
          onPress={() => {
            handleSubmit();
          }}
          className={`rounded-full p-4 ${isValid ? "bg-listBut" : "bg-gray-500"} items-center justify-center absolute bottom-4 left-6 right-6`}
        >
          <Text className="text-white text-lg font-medium">Post It!</Text>
        </TouchableHighlight>
      </View>
    </SafeAreaView>
  );
}
