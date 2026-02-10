import {
  View,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  ActivityIndicator,
  ToastAndroid,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRight, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import ModalForDeleteAccount from "../components/ModalForDeleteAccount";

export default function SettingsScreen() {
  const navigation = useNavigation();
  const { user, logout, logOutLoading } = useAuth();

  const [visible, setVisible] = React.useState(false);

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ModalForDeleteAccount visible={visible} setVisible={setVisible} />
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
          <AppText
            style={{ fontFamily: "PoppinsMedium" }}
            className="text-white text-2xl"
          >
            Settings
          </AppText>
        </View>
        <View className="flex flex-col gap-1 mt-0">
          {/* <View style={{ height: 1, backgroundColor: "#808080" }}></View> */}
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("ChangePassword");
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                {/* <Heart size={50} color="white" strokeWidth={1.2} /> */}
                <AppText
                  style={{ fontFamily: "PoppinsMedium" }}
                  className="text-white text-lg"
                >
                  Change Password
                </AppText>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={1.2} />
            </View>
          </TouchableOpacity>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
          <TouchableOpacity
            onPress={() => {
              logout();
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                {/* <Settings size={50} color="white" strokeWidth={1.2} /> */}
                <AppText
                  style={{ fontFamily: "PoppinsMedium" }}
                  className="text-white text-lg"
                >
                  Logout
                </AppText>
              </View>
              <ActivityIndicator
                size="small"
                color="#ffffff"
                animating={logOutLoading}
              />
              {/* <ChevronRight size={24} color="white" strokeWidth={1.2} /> */}
            </View>
          </TouchableOpacity>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
          <TouchableOpacity
            onPress={() => {
              setVisible(true);
            }}
            className="rounded-lg"
          >
            <View className="flex flex-row justify-between items-center gap-4 py-5 px-2">
              <View className="flex flex-row items-center gap-4">
                {/* <Shield size={50} color="white" strokeWidth={1.2} /> */}
                <AppText
                  style={{ fontFamily: "PoppinsMedium" }}
                  className="text-red-500 text-lg"
                >
                  Delete Account
                </AppText>
              </View>
              {/* <ChevronRight size={24} color="white" strokeWidth={1.2} /> */}
            </View>
          </TouchableOpacity>
          <View style={{ height: 1, backgroundColor: "#808080" }}></View>
        </View>
      </View>
    </SafeAreaView>
  );
}
