import { View, Text, TouchableOpacity, TouchableHighlight } from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function ImageSelectionScreen({ route }) {
  const { itemData } = route.params;
  console.log("Item Data in Image Selection Screen:", itemData);
  const [isValid, setIsValid] = React.useState(true); // Assume validation is done elsewhere
  const handleSubmit = () => {
    console.log("Proceeding to Image Selection with Data:", itemData);
  };
  
  const navigation = useNavigation();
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
          <AppText className="text-white text-2xl font-medium">Select Images</AppText>
        </View>
        <TouchableHighlight
          disabled={!isValid}
          onPress={() => {
            navigation.navigate("PriceSelectionScreen", { itemData: itemData });
            handleSubmit();
          }}
          className={`rounded-full p-4 ${isValid ? "bg-listBut" : "bg-gray-500"} items-center justify-center absolute bottom-4 left-6 right-6`}
        >
          <AppText className="text-white text-lg font-medium">Next</AppText>
        </TouchableHighlight>
      </View>
    </SafeAreaView>
  );
}
