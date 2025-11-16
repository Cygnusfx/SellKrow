import {
  View,
  Text,
  Dimensions,
  TextInput,
  StyleSheet,
  TouchableHighlight,
  Image,
  Alert,
  Modal,
} from "react-native";
import * as Location from "expo-location";
import AppText from "../components/AppText";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView, {
  UrlTile,
  Marker,
  Polygon,
  Circle,
  Callout,
} from "react-native-maps";
import {
  ArrowBigRight,
  EllipsisVertical,
  Eye,
  Feather,
  Heart,
  LocationEdit,
  MapPin,
  Search,
} from "lucide-react-native";
import { ActivityIndicator } from "react-native-paper";

export const ModalContext = ({ visible, setVisible }) => {
  const { width, height } = Dimensions.get("window");
  const newWidth = width * 0.4;
  const newHeight = (newWidth * 4) / 5;
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        setVisible(false);
      }}
    >
      <View className="flex-1 justify-center">
        <View
          style={{ height: height * 0.29, width: width }}
          className="absolute bottom-0 flex flex-col gap-4 bg-black rounded-t-3xl px-4 py-6"
        >
          <View className="flex flex-row gap-5">
            <View
              style={{ width: newWidth, height: newHeight }}
              className="bg-smallBut rounded-xl "
            ></View>
            <View
              style={{ height: newHeight }}
              className="flex-1 flex-col justify-between items-start gap-6 py-2"
            >
              <View className="flex flex-col gap-2">
                <View className="flex flex-row justify-between items-center">
                  <View className="flex flex-row items-baseline">
                    <Text className="text-money text-4xl font-bold">₹2700</Text>
                    <Text className="text-money text-md font-bold">/day</Text>
                  </View>
                </View>
                <View className="flex flex-col">
                  <Text className="text-white text-md leading-5">
                    BMW 3 Series 2018
                  </Text>
                  <Text className="text-white text-md leading-5">
                    2024-10000km
                  </Text>
                </View>
              </View>
              <View className="flex flex-row items-center gap-3">
                <View className="flex flex-row items-center gap-1">
                  <MapPin size={14} color="white" strokeWidth={1.5} />
                  <Text className="text-white text-md">
                    Dilshad Garden, Delhi
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <TouchableHighlight className="flex bg-blue-600 rounded-full items-center justify-center py-4">
            <Text className="text-white font-semibold">View Details</Text>
          </TouchableHighlight>
          <TouchableHighlight
            onPress={() => setVisible(false)}
            className="flex rounded-full items-center justify-center py-1"
          >
            <Text className="text-blue-500 font-medium text-sm">Cancel</Text>
          </TouchableHighlight>
        </View>
      </View>
    </Modal>
  );
};

export default function LocationScreen() {
  const [text, setText] = useState("");
  const { width, height } = Dimensions.get("window");
  const [location, setLocation] = useState(null);
  const [visible, setVisible] = useState(false);
  const newWidth = width * 0.4;
  const newHeight = (newWidth * 4) / 5;
  console.log(location);
  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          Alert.alert("Permission denied", "Location access is required.");
          return;
        }

        let current = await Location.getCurrentPositionAsync({});
        setLocation(current.coords);
      } catch (error) {
        console.error("Error getting location:", error);
      }
    })();
  }, []);
  const carListings = [
    {
      id: 1,
      title: "Honda City",
      latitude: 28.6139,
      longitude: 77.209,
    },
    {
      id: 2,
      title: "Hyundai i20",
      latitude: 28.5355,
      longitude: 77.391,
    },
    {
      id: 3,
      title: "Maruti Swift",
      latitude: 28.7041,
      longitude: 77.1025,
    },
  ];

  if (!location) {
    return (
      <View className="flex-1 justify-center items-center bg-card2">
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ModalContext visible={visible} setVisible={setVisible} />

      <View className="flex flex-row items-center px-4 gap-4 py-2">
        {/* <View className="flex flex-col py-2 gap-3"> */}
        <TextInput
          className="flex-1 h-12 text-white rounded-full bg-card2 px-4"
          placeholderTextColor="#999"
          onChangeText={setText}
          value={text}
          placeholder="Search Products"
          multiline={false}
          numberOfLines={1}
        />
        <TouchableHighlight
          style={{}}
          onPress={() => {
            setVisible(true);
          }}
          className="rounded-full"
        >
          <View className="flex flex-row gap-2 justify-center items-center bg-blue-500 rounded-full h-12 w-12 p-3 ">
            <Search name="bell" size={22} color="white" />
          </View>
        </TouchableHighlight>

        {/* </View> */}
      </View>
      {/* <MapView
        style={styles.map}
        region={{
          latitude: location?.latitude,
          longitude: location?.longitude,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
        showsUserLocation={true}
      >
        <UrlTile
          urlTemplate="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          maximumZ={10}
          tileSize={256}
        />

        <Marker
          coordinate={{
            latitude: location?.latitude,
            longitude: location?.longitude,
          }}
          title="Car"
          description="Car gg"
          onPress={() => setVisible(true)}
        >
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
            }}
            className="flex h-9 w-9 rounded-md items-center justify-center"
          >
            <Image
              source={require("../../assets/car.png")}
              className="w-10 h-10"
              resizeMode="cover"
            />
          </View>
        </Marker>
        {carListings.map((car) => (
          <Marker
            key={car.id}
            coordinate={{
              latitude: car.latitude,
              longitude: car.longitude,
            }}
            onPress={() => Alert.alert("Car Selected", car.title)}
          >
            <Image
              source={require("../../assets/car.png")}
              style={{ width: 40, height: 40 }}
            />
            <Callout>
              <Text>{car.title}</Text>
            </Callout>
          </Marker>
        ))}
        
      </MapView> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});
