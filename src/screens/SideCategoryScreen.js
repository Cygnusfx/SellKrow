import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import ChocoButtons from "../components/ChocoButtons";
import SideButtons from "../components/SideButtons";

export default function SideCategoryScreen({ route }) {
  const { category, OutsideIndex } = route.params;
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const [selectedIndexForInside, setSelectedIndexForInside] =
    React.useState(OutsideIndex);
  const tabData = [
    { id: 0, title: "Cars", icon: "car" },
    { id: 1, title: "Properties", icon: "property" },
    { id: 3, title: "Mobiles", icon: "mobile" },
    { id: 4, title: "Gaming", icon: "console" },
    { id: 5, title: "Bikes", icon: "bike" },
    { id: 6, title: "Appliances", icon: "appliance" },
    { id: 7, title: "Furniture", icon: "furniture" },
  ];
  const icons = {
    car: require("../../assets/car.png"),
    property: require("../../assets/property.png"),
    mobile: require("../../assets/phone.png"),
    console: require("../../assets/gaming.png"),
    bike: require("../../assets/bike.png"),
    appliance: require("../../assets/appliances.png"),
    furniture: require("../../assets/sofa.png"),
  };
  const handleClick = (value) => {
    setSelectedIndexForInside(value);
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} className="flex-1 bg-background">
      <View className="flex-1 flex-col py-4 gap-4 ">
        <View className="flex flex-row items-center px-4 py-2 gap-3">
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
            Category
          </AppText>
        </View>
        <View className="flex flex-row">
          <View style={{ height: height, width: width * 0.25 }}>
            <FlatList
              showsVerticalScrollIndicator={false}
              numColumns={1}
              data={tabData} // array of items
              contentContainerStyle={{
                paddingBottom: 400,
                paddingHorizontal: 0,
              }}
              renderItem={({ item, index }) => (
                <SideButtons
                  title={item.title}
                  icon={icons[item.icon]}
                  onPress={handleClick}
                  index={index}
                  selectedIndex={selectedIndexForInside}
                />
              )} // how each item should look
              keyExtractor={(item) => item.id} // unique key for each item
              // contentContainerStyle={{ gap: 14 }}
            />
          </View>
          <View
            style={{ height: height, width: width * 0.75 }}
            className=" bg-card2"
          ></View>

          {/* <FlatList
            showsVerticalScrollIndicator={false}
            numColumns={2}
            data={tabData} // array of items
            renderItem={({ item }) => (
              <ChocoButtons title={item.title} icon={icons[item.icon]} />
            )} // how each item should look
            keyExtractor={(item) => item.id} // unique key for each item
            // contentContainerStyle={{ gap: 14 }}
          /> */}
        </View>
      </View>
    </SafeAreaView>
  );
}
