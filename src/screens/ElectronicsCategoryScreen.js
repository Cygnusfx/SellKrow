import {
  View,
  Text,
  TouchableOpacity,
  TouchableHighlight,
  Image,
  FlatList,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRight, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

export default function ElectronicsCategoryScreen() {
  const navigation = useNavigation();

  const icons = {
    tv: require("../../assets/tv.png"),
    kitchen: require("../../assets/kitchen.png"),
    computer: require("../../assets/computer.png"),
    camera: require("../../assets/camera.png"),
    fridge: require("../../assets/appliances.png"),
    computer_accessories: require("../../assets/computer_access.png"),
    hard_disks: require("../../assets/printer.png"),
    ac: require("../../assets/ac.png"),
    washing_machine: require("../../assets/washing_machine.png"),
  };
  const ItemsDetails = [
    {
      id: 1,
      title: "TVs, Video - Audio",
      icon: "tv",
    },
    {
      id: 2,
      title: "Kitchen & Other Appliances",
      icon: "kitchen",
    },
    { id: 3, title: "Computers & Laptops", icon: "computer" },
    { id: 4, title: "Cameras & Lenses", icon: "camera" },
    { id: 5, title: "Fridges & Freezers", icon: "fridge" },
    {
      id: 6,
      title: "Computer Accessories",
      icon: "computer_accessories",
    },
    { id: 7, title: "Hard Disks, Printers & Monitors", icon: "hard_disks" },
    { id: 8, title: "ACs & Coolers", icon: "ac" },
    { id: 9, title: "Washing Machines", icon: "washing_machine" },
  ];
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="flex flex-col px-4 py-4">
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
            Electronics & Appliances
          </AppText>
        </View>
        <View className="pb-20">
          <FlatList
            showsVerticalScrollIndicator={false}
            numColumns={1}
            data={ItemsDetails} // array of items
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              paddingBottom: 40,
            }}
            renderItem={({ item }) => (
              <View className="flex flex-col gap-1">
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate("DetailsScreen", {
                      itemData: { title: item.title },
                      context: "Electronics",
                    });
                  }}
                  className="rounded-lg mt-1"
                >
                  <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
                    <View className="flex flex-row items-center gap-4">
                      <View className="rounded-full bg-card w-16 h-16 items-center justify-center">
                        <Image
                          source={icons[item.icon]}
                          className={`w-11 h-11`}
                        />
                      </View>
                      <AppText className="text-white text-lg font-regular">
                        {item.title}
                      </AppText>
                    </View>
                    <ChevronRight size={24} color="white" strokeWidth={1.5} />
                  </View>
                </TouchableOpacity>
                {item.id !== ItemsDetails.length && (
                  <View
                    style={{ height: 1, backgroundColor: "#808080" }}
                  ></View>
                )}
              </View>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
