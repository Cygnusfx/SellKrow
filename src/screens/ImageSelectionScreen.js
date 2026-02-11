import {
  View,
  Text,
  TouchableOpacity,
  TouchableHighlight,
  Dimensions,
  FlatList,
  Image,
} from "react-native";
import React, { useState } from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Delete, MoveLeft, Plus, Trash, Trash2 } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import ChocoButtons from "../components/ChocoButtons";

export default function ImageSelectionScreen({ route }) {
  const { itemData } = route.params;
  const navigation = useNavigation();
  const { height, width } = Dimensions.get("window");
  const [isValid, setIsValid] = React.useState(false); // Assume validation is done elsewhere
  const [image, setImage] = useState([]);
  const handleSubmit = () => {
    //console.log("Proceeding to Image Selection with Data:", itemData);
  };
  //console.log("Item Data in Image Selection Screen:", itemData);

  const newWidth = width * 0.93;
  const newHeight = (newWidth * 3) / 4;

  const withId = (assets) =>
    assets.map((asset) => ({
      ...asset,
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    }));

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission required",
        "Permission to access the media library is required.",
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: false,
      aspect: [4, 3],
      quality: 1,
      base64: false,
      allowsMultipleSelection: true,
    });

    // console.log("Image Picker Result:", result.assets);
    if (!result.canceled && result.assets?.length > 0) {
      const assetsWithId = withId(result.assets);

      setImage((prev) => {
        const updated = [...prev, ...assetsWithId];
        setIsValid(updated.length === 0);
        return updated;
      });
    }
  };

  // console.log("Current Images:", image);
  const removeImage = (indexToRemove) => {
    setImage((prev) => {
      const updated = prev.filter((_, index) => index !== indexToRemove);
      setIsValid(updated.length === 0); // or `updated.length > 0` based on logic
      return updated;
    });
  };
  // const removeImage = (indexToRemove) => {
  //   setImage((prev) => prev.filter((_, index) => index !== indexToRemove));
  //   setIsValid(image.length - 1 > 0); // Update validation
  // };

  //console.log("Selected Image URI:", image);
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
          <AppText className="text-white text-2xl font-medium">
            Select Images
          </AppText>
        </View>
        {image?.length > 0 && (
          <View
            style={{ height: newHeight, width: newWidth }}
            className="bg-card2 overflow-hidden rounded-lg"
          >
            <FlatList
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              horizontal={true}
              pagingEnabled
              data={image} // array of items
              renderItem={({ item, index }) => (
                <View className="flex items-center justify-center ">
                  <Image
                    source={{ uri: item.uri }}
                    style={{
                      resizeMode: "cover",
                      height: newHeight,
                      width: newWidth,
                    }}
                    // className="  z-10"
                  />
                  <TouchableOpacity
                    onPress={() => {
                      removeImage(index);
                    }}
                    className="absolute bottom-2 right-2 bg-card2 bg-opacity-50 rounded-full p-1"
                  >
                    <Trash2 size={22} color="red" strokeWidth={1.5} />
                  </TouchableOpacity>
                </View>
              )} // how each item should look
              keyExtractor={(item) => item.id} // unique key for each item
              // contentContainerStyle={{ gap: 14 }}
              // columnWrapperStyle={{
              //   gap: 14,
              // }}
            />
          </View>
        )}
        <TouchableOpacity
          onPress={() => {
            pickImage();
          }}
          className="overflow-hidden rounded-lg p-5 border-2 border-dashed border-gray-500 items-center justify-center"
        >
          <Plus size={40} color="white" strokeWidth={1.5} />
        </TouchableOpacity>
        <TouchableHighlight
          disabled={image.length === 0}
          onPress={() => {
            const nextData = {
              ...itemData,
              images: image, // always fresh
            };
            navigation.navigate("PriceSelectionScreen", {
              itemData: nextData,
            });
            handleSubmit();
          }}
          className={`rounded-full p-4 ${image.length > 0 ? "bg-listBut" : "bg-gray-500"} items-center justify-center absolute bottom-4 left-6 right-6`}
        >
          <AppText className="text-white text-lg font-medium">Next</AppText>
        </TouchableHighlight>
      </View>
    </SafeAreaView>
  );
}
