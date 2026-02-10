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
  ToastAndroid,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import * as Location from "expo-location";
import {
  MapView,
  Camera,
  Images,
  PointAnnotation,
  ShapeSource,
  CircleLayer,
  RasterSource,
  RasterLayer,
  SymbolLayer,
} from "@maplibre/maplibre-react-native";

import AppText from "../components/AppText";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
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
import ListingCards from "../components/ListingCards";
import { ActivityIndicator } from "react-native-paper";
import { useAuth } from "../context/AuthContext";
import { API_URL_DEVICE } from "@env";
import { useNavigation } from "@react-navigation/native";

export const ModalContext = ({
  visible,
  setVisible,
  setSelectedListing,
  selectedListing,
  selectedCluster,
  setSelectedCluster,
}) => {
  const navigation = useNavigation();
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
        setTimeout(() => {
          setSelectedListing(null);
        }, 200);
      }}
    >
      <View className="flex-1 justify-center">
        <View
          style={{ width: width, paddingBottom: 44 }}
          className="absolute bottom-0 flex flex-col gap-4 bg-black rounded-t-3xl px-4 py-6"
        >
          <View className="flex flex-row gap-5">
            <View
              style={{ width: newWidth, height: newHeight }}
              className="rounded-xl "
            >
              <Image
                source={{ uri: selectedListing?.mediaUrls?.[0]?.url }}
                style={{
                  resizeMode: "cover",
                  height: newHeight,
                  width: newWidth,
                }}
                className="rounded-xl "
              />
            </View>
            <View
              style={{ height: newHeight }}
              className="flex-1 flex-col justify-between items-start gap-6 py-2"
            >
              <View className="flex flex-col gap-2">
                <View className="flex flex-row justify-between items-center">
                  <View className="flex flex-row items-baseline">
                    <AppText
                      style={{ fontFamily: "PoppinsSemiBold" }}
                      className="text-money text-4xl"
                    >
                      ₹{selectedListing?.price}
                    </AppText>
                    {/* <Text className="text-money text-md font-bold">/day</Text> */}
                  </View>
                </View>
                <View className="flex flex-col">
                  <AppText className="text-white text-md leading-5">
                    {selectedListing?.title}
                  </AppText>
                  {/* <AppText className="text-white text-md leading-5">
                    2024-10000km
                  </AppText> */}
                </View>
              </View>
              <View className="flex flex-row items-center gap-3">
                <View className="flex flex-row items-center gap-1">
                  <MapPin size={14} color="white" strokeWidth={1.5} />
                  <AppText className="text-white text-md">
                    {selectedListing?.address?.short}
                  </AppText>
                </View>
              </View>
            </View>
          </View>
          <TouchableHighlight
            onPress={() => {
              setVisible(false);
              navigation.navigate("ListingDetailScreen", {
                item: selectedListing,
              });
              setTimeout(() => {
                setSelectedListing(null);
              }, 200);
            }}
            className="flex bg-blue-600 rounded-full items-center justify-center py-4"
          >
            <AppText className="text-white font-semibold">View Details</AppText>
          </TouchableHighlight>
          <TouchableHighlight
            onPress={() => {
              setVisible(false);
              setTimeout(() => setSelectedListing(null), 150);
            }}
            className="flex rounded-full items-center justify-center py-1"
          >
            <Text className="text-blue-500 font-medium text-sm">Cancel</Text>
          </TouchableHighlight>
        </View>
      </View>
    </Modal>
  );
};

export const ExpandedModalContext = ({
  isVisibleExpanded,
  setIsVisibleExpanded,
  setSelectedCluster,
  selectedCluster,
}) => {
  const { width, height } = Dimensions.get("window");
  const newWidth = width * 0.4;
  const newHeight = (newWidth * 4) / 5;
  const navigation = useNavigation();
  const onClose = () => {
    setIsVisibleExpanded(false);
    setTimeout(() => {
      setSelectedCluster(null);
    }, 200);
  };
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisibleExpanded}
      onRequestClose={() => {
        setIsVisibleExpanded(false);
        setTimeout(() => {
          setSelectedCluster(null);
        }, 200);
      }}
    >
      <View className="flex-1 justify-center">
        <View
          style={{ height: height * 0.9, width: width, paddingBottom: 44 }}
          className="absolute bottom-0 flex flex-col gap-4 bg-black rounded-t-3xl px-4 pt-4"
        >
          <TouchableOpacity
            className="self-center px-6 py-2 bg-card rounded-full"
            onPress={() => {
              setIsVisibleExpanded(false);
              setTimeout(() => {
                setSelectedCluster(null);
              }, 200);
            }}
          >
            <AppText className="text-white text-lg font-semibold">
              Close
            </AppText>
          </TouchableOpacity>
          <View className="flex-1 justify-center items-center">
            <ScrollView
              style={{ paddingBottom: 100 }}
              showsVerticalScrollIndicator={false}
            >
              <View className="flex flex-col justify-center items-center gap-4 py-4">
                {selectedCluster?.map((item, index) => {
                  return (
                    <ListingCards
                      key={index}
                      item={item}
                      context="expanded"
                      onClose={onClose}
                    />
                  );
                })}
              </View>
            </ScrollView>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default function LocationScreen() {
  const { user, refreshUser } = useAuth();
  const [text, setText] = useState("");
  const { width, height } = Dimensions.get("window");
  const [location, setLocation] = useState(null);
  const [visible, setVisible] = useState(false);
  const [isVisibleExpanded, setIsVisibleExpanded] = useState(false);
  const [fetchedItems, setFetchedItems] = useState([]);
  const [clusters, setClusters] = useState([]);
  const [selectedListing, setSelectedListing] = useState(null);
  const [selectedCluster, setSelectedCluster] = useState([]);
  const newWidth = width * 0.4;
  const newHeight = (newWidth * 4) / 5;
  // console.log(location);
  const cameraRef = useRef(null);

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
    handleSearch();
  }, []);

  useEffect(() => {
    if (fetchedItems?.length) {
      const grouped = clusterListings(fetchedItems, 150); // 150 meters
      setClusters(grouped);
    }
  }, [fetchedItems]);

  const handleSearch = async () => {
    try {
      const response = await fetch(
        `${API_URL_DEVICE}/api/map/get_map_posts?lat=${user?.latitude || location?.latitude}&lng=${user?.longitude || location?.longitude}&search=${text}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const data = await response.json();
      // console.log("Search results:", data.listings);
      setFetchedItems(data.listings);
    } catch (error) {
      ToastAndroid.show("Error searching products", ToastAndroid.SHORT);
      console.error("Search error:", error);
    }
  };

  const clusterListings = (listings, radiusInMeters = 100) => {
    const clusters = [];

    const distance = (lat1, lon1, lat2, lon2) => {
      const R = 6371000; // meters
      const dLat = ((lat2 - lat1) * Math.PI) / 180;
      const dLon = ((lon2 - lon1) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

    listings.forEach((listing) => {
      let added = false;

      for (let cluster of clusters) {
        const dist = distance(
          cluster.latitude,
          cluster.longitude,
          Number(listing.latitude),
          Number(listing.longitude),
        );

        if (dist <= radiusInMeters) {
          cluster.listings.push(listing);
          added = true;
          break;
        }
      }

      if (!added) {
        clusters.push({
          latitude: Number(listing.latitude),
          longitude: Number(listing.longitude),
          listings: [listing],
        });
      }
    });

    return clusters;
  };

  // console.log("Clusters:", clusters);

  const tabData = [
    { id: 0, title: "Cars", icon: "car" },
    { id: 1, title: "Properties", icon: "property" },
    { id: 3, title: "Mobiles", icon: "mobile" },
    { id: 4, title: "Gaming", icon: "console" },
    { id: 5, title: "Bikes", icon: "bike" },
    { id: 6, title: "Electronics", icon: "appliance" },
    { id: 7, title: "Furniture", icon: "furniture" },
    { id: 8, title: "See all", icon: "more" },
  ];
  const markerImages = {
    car: require("../../assets/car.png"),
    property: require("../../assets/property.png"),
    mobile: require("../../assets/phone.png"),
    gaming: require("../../assets/gaming.png"),
    bike: require("../../assets/bike.png"),
    appliance: require("../../assets/appliances.png"),
    furniture: require("../../assets/sofa.png"),
    more: require("../../assets/tv.png"),
  };

  const getMarkerIcon = (category) => {
    if (!category) return icons.more;

    const normalized = category.trim().toLowerCase();

    const tab = tabData.find(
      (t) => t.title.trim().toLowerCase() === normalized,
    );

    return tab ? icons[tab.icon] : icons.more;
  };

  const ICON_SIZES = {
    car: 0.03,
    property: 0.03,
    mobile: 0.02,
    gaming: 0.08,
    bike: 0.03,
    appliance: 0.03,
    furniture: 0.03,
    more: 0.03,
  };

  const latitude = Number(user?.latitude ?? location?.latitude);
  const longitude = Number(user?.longitude ?? location?.longitude);

  const geoJson = useMemo(
    () => ({
      type: "FeatureCollection",
      features: clusters
        .map((cluster, index) => {
          const lat = Number(cluster.latitude);
          const lng = Number(cluster.longitude);

          if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

          const category =
            cluster.listings[0]?.adData?.category?.toLowerCase() || "more";

          return {
            type: "Feature",
            geometry: {
              type: "Point",
              coordinates: [lng, lat],
            },
            properties: {
              id: index,
              isCluster: cluster.listings.length > 1,
              count: cluster.listings.length,
              category,
              iconSize: ICON_SIZES[category] ?? 0.6, // 👈 per marker
              listings: cluster.listings,
            },
          };
        })
        .filter(Boolean),
    }),
    [clusters],
  );
  const userLocationGeoJson = useMemo(
    () => ({
      type: "FeatureCollection",
      features:
        Number.isFinite(latitude) && Number.isFinite(longitude)
          ? [
              {
                type: "Feature",
                geometry: {
                  type: "Point",
                  coordinates: [longitude, latitude], // lng, lat
                },
                properties: {},
              },
            ]
          : [],
    }),
    [latitude, longitude],
  );

  // if (!location) {
  //   return (
  //     <View className="flex-1 justify-center items-center bg-card2">
  //       <ActivityIndicator size="large" color="#007AFF" />
  //     </View>
  //   );
  // }

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null; // 🚨 prevent map render
  }

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {visible && selectedListing && (
        <ModalContext
          visible={visible}
          setVisible={setVisible}
          setSelectedListing={setSelectedListing}
          selectedListing={selectedListing}
          // selectedCluster={selectedCluster}
          // setSelectedCluster={setSelectedCluster}
        />
      )}

      {/* {isVisibleExpanded || selectedListing || ( */}
      <ExpandedModalContext
        isVisibleExpanded={isVisibleExpanded}
        setIsVisibleExpanded={setIsVisibleExpanded}
        setSelectedCluster={setSelectedCluster}
        selectedCluster={selectedCluster}
      />
      {/* )} */}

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
            handleSearch();
            // setIsVisibleExpanded(true);
          }}
          className="rounded-full"
        >
          <View className="flex flex-row gap-2 justify-center items-center bg-blue-500 rounded-full h-12 w-12 p-3 ">
            <Search name="search" size={22} color="white" />
          </View>
        </TouchableHighlight>

        {/* </View> */}
      </View>
      <MapView
        style={styles.map}
        mapStyle="https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json"
      >
        <Camera
          ref={cameraRef}
          defaultSettings={{
            centerCoordinate: [longitude, latitude],
            zoomLevel: 14,
          }}
        />
        <Images images={markerImages} />

        {/* Markers & Clusters */}
        <ShapeSource
          id="listings"
          shape={geoJson}
          onPress={(e) => {
            const feature = e.features[0];
            const props = feature.properties;
            if (!feature) return;

            const [lng, lat] = feature.geometry.coordinates;

            // animate camera
            cameraRef.current?.flyTo([lng, lat], 800);

            if (props.isCluster) {
              setSelectedCluster(props.listings);
              setIsVisibleExpanded(true);
            } else {
              setSelectedListing(props.listings[0]);
              setVisible(true);
            }
          }}
        >
          <CircleLayer
            id="marker-bg"
            sourceID="markers"
            style={{
              circleRadius: ["get", "isCluster"], // dynamic size
              circleColor: "#2563eb",
              circleOpacity: 0.95,
              circleStrokeWidth: 2,
              circleStrokeColor: "#fff",
              circleRadius: 18,
              circleOpacity: 0.9,
            }}
          />

          {/* SINGLE MARKERS */}
          <SymbolLayer
            id="markers"
            filter={["!", ["get", "isCluster"]]}
            style={{
              iconImage: ["get", "category"], // matches Images keys
              iconSize: ["get", "iconSize"],
              iconAllowOverlap: true,
            }}
          />

          {/* CLUSTERS */}
          <SymbolLayer
            id="cluster-count"
            filter={["get", "isCluster"]}
            style={{
              textField: ["get", "count"],
              textSize: 12,
              textColor: "#ffffff",
            }}
          />
        </ShapeSource>

        {/* User location */}
        <ShapeSource id="user-location-source" shape={userLocationGeoJson}>
          <CircleLayer
            id="user-location-bg"
            style={{
              circleRadius: 50,
              circleColor: "rgba(0,123,255,0.2)",
              circleStrokeColor: "rgba(0,123,255,0.5)",
              circleStrokeWidth: 2,
            }}
          />
        </ShapeSource>

        {/* {clusters.map((cluster, index) => {
          const clat = Number(cluster.latitude);
          const clng = Number(cluster.longitude);
          const isCluster = cluster.listings.length > 1;
          if (isCluster) {
            return (
              <PointAnnotation
                key={`marker-${index}`}
                id={`marker-${index}-${clat}-${clng}`}
                coordinate={[clng, clat]}
                onSelected={() => {
                  if (isVisibleExpanded) return;
                  setSelectedCluster(cluster?.listings);
                  setIsVisibleExpanded(true);
                }}
              >
                <View style={styles.cluster}>
                  <Text style={styles.clusterText}>
                    {cluster?.listings?.length}
                  </Text>
                </View>
              </PointAnnotation>
            );
          }
          const listing = cluster?.listings[0];

          if (!Number.isFinite(clat) || !Number.isFinite(clng)) return null;

          return (
            <PointAnnotation
              key={`marker-${index}`}
              id={`marker-${index}-${clat}-${clng}`}
              coordinate={[clng, clat]}
              onSelected={() => {
                if (visible) return;
                console.log("Selected listing:", listing);
                setSelectedListing(listing);
                setVisible(true);
              }}
            >
              <View style={styles.markerContainer}>
                <Image
                  source={getMarkerIcon(listing?.adData?.category)}
                  style={styles.markerIcon}
                  resizeMode="contain"
                />
              </View>
            </PointAnnotation>
          );
        })} */}
      </MapView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  cluster: {
    backgroundColor: "#2563eb",
    borderRadius: 30,
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fff",
    elevation: 5,
  },
  clusterText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  markerContainer: {
    backgroundColor: "#fff",
    padding: 2,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
    width: 34,
    height: 34,
  },
  markerIcon: {
    width: 20,
    height: 20,
  },
});
