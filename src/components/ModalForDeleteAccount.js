import {
  View,
  Text,
  Dimensions,
  Modal,
  TouchableHighlight,
  ToastAndroid,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import AppText from "./AppText";
import { BadgeX, Shredder } from "lucide-react-native";
import { API_URL_DEVICE } from "@env";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../context/Supabase";

export default function ModalForDeleteAccount({ visible, setVisible }) {
  const { user, refreshUser, logout } = useAuth();
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const newWidth = width * 0.4;
  const newHeight = (newWidth * 4) / 5;
  const [loading, setLoading] = useState(false);
  // console.log("ModalForDelete selectedItem:", selectedItem);

  const handleDeleteAccount = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL_DEVICE}/api/user/delete_user`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          // authorization: `Bearer ${user?.userData?.access_token}`,
        },
        body: JSON.stringify({ userId: user?.id }),
      });
      ToastAndroid.show("Account deleted successfully", ToastAndroid.SHORT);
    } catch (error) {
      console.error("Error deleting account:", error);
      ToastAndroid.show("Failed to delete account", ToastAndroid.SHORT);
    } finally {
      setLoading(false);
      logout();
    }
  };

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
          style={{ width: width, gap: 24, paddingBottom: 44}}
          className="absolute bottom-0 flex flex-col bg-black rounded-t-3xl px-4 py-6"
        >
          <View className="flex flex-col items-center gap-3">
            <BadgeX size={70} color="#ff5d5d" strokeWidth={1.4} />
            <AppText
              style={{ width: width * 0.6 }}
              className="text-white text-xl font-semibold text-center"
            >
              Are you sure?
            </AppText>
            <AppText
              style={{ width: width * 0.9 }}
              className="text-[#ff5d5d] text-sm text-center"
            >
              Deleting your account will permanently erase your profile,
              listings, and conversations. This action cannot be undone.
            </AppText>
          </View>
          <View className="flex flex-col gap-3 px-4">
            <TouchableHighlight
              disabled={loading}
              onPress={() => {
                handleDeleteAccount();
                setTimeout(() => {
                  setVisible(false);
                }, 500);
              }}
              className="flex bg-red-500 rounded-full items-center justify-center py-4"
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <AppText className="text-white font-semibold">
                  Yeah, delete it
                </AppText>
              )}
            </TouchableHighlight>
            <TouchableHighlight
              disabled={loading}
              onPress={() => {
                setVisible(false);
              }}
              className="flex rounded-full items-center justify-center py-1"
            >
              <Text className="text-white font-medium text-sm">Cancel</Text>
            </TouchableHighlight>
          </View>
        </View>
      </View>
    </Modal>
  );
}
