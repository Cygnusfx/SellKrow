import {
  View,
  Text,
  TouchableOpacity,
  TouchableHighlight,
  TextInput,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { IndianRupee, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function PriceSelectionScreen({ route }) {
  const { itemData } = route.params;
  const navigation = useNavigation();
  const [text, setText] = React.useState("");

  const isValid = text.trim().length > 0;
  const completeData = {
    ...itemData,
    price: text,
  };
  //console.log("Item Data in Price Selection Screen:", itemData);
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
          <AppText className="text-white text-2xl font-medium">Select Price</AppText>
        </View>
        <AppText className="text-location text-md font-regular">
          Enter the price at which you want to sell your item.
        </AppText>
        <View className="flex flex-row items-center gap-1">
          <IndianRupee size={35} color="white" strokeWidth={2} />

          <TextInput
            keyboardType="numeric"
            style={{ height: 50 }}
            className="flex-1 text-white text-lg rounded-full bg-card2 px-6"
            placeholderTextColor="#999"
            onChangeText={setText}
            value={text}
            placeholder="Enter Price"
            multiline={false}
            numberOfLines={1}
          />
        </View>

        <TouchableHighlight
          disabled={!isValid}
          onPress={() => {
            navigation.navigate("SelectLocationScreen", { itemData: completeData });
            // handleSubmit();
          }}
          className={`rounded-full p-4 ${isValid ? "bg-listBut" : "bg-gray-500"} items-center justify-center absolute bottom-4 left-6 right-6`}
        >
          <AppText className="text-white text-lg font-medium">Next</AppText>
        </TouchableHighlight>
      </View>
    </SafeAreaView>
  );
}
