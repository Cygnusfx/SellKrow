import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StatusBar,
  StyleSheet,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

export default function GetStartedScreen() {
  const navigation = useNavigation();
  return (
    <>
      <StatusBar barStyle="dark-content" translucent={true} />
      <View className="flex-1 bg-background">
        <LinearGradient
          // Background Linear Gradient
          colors={[
            "transparent",
            "rgba(0,0,0,0.2)",
            "rgba(18,18,18,0.92)",
            "rgba(18,18,18,1)",
          ]}
          style={styles.background}
        />
        <Image
          source={require("../../assets/handshake.jpg")}
          style={{ resizeMode: "cover", height: 800 }}
          className=" w-full z-10"
        />
        <View className="absolute bottom-10 flex flex-col px-4 py-4 z-30 gap-3">
          <View className="flex flex-col leading-6">
            <AppText
              style={{ fontFamily: "PoppinsSemiBold" }}
              className="text-white text-5xl font-medium"
            >
              Sell Simply.
            </AppText>
            <AppText
              style={{ fontFamily: "PoppinsSemiBold" }}
              className="text-white text-5xl font-medium"
            >
              Connect Quickly.
            </AppText>
          </View>
          <AppText className="text-location text-lg mb-4 leading-5">
            List your items in just a few clicks. We connect you straight to
            interested buyers.
          </AppText>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Auth", { screen: "RegisterScreen" });
            }}
            className="bg-listBut w-full py-5 rounded-full items-center justify-center"
          >
            <AppText className="text-white text-lg font-medium">
              Get Started
            </AppText>
          </TouchableOpacity>
          <View className="flex flex-row justify-center items-center gap-1">
            <AppText className="text-white text-md font-regular">
              Already have an account?
            </AppText>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate("Auth", { screen: "LoginScreen" });
              }}
            >
              <AppText
                style={{ fontFamily: "PoppinsSemiBold" }}
                className="text-white text-md font-medium"
              >
                Login
              </AppText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "orange",
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: "100%",
    zIndex: 20,
  },
  button: {
    padding: 15,
    alignItems: "center",
    borderRadius: 5,
  },
  text: {
    backgroundColor: "transparent",
    fontSize: 15,
    color: "#fff",
  },
});
