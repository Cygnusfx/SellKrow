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
import { Shredder } from "lucide-react-native";
import { API_URL_DEVICE } from "@env";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../context/Supabase";

export default function ModalForDelete({
  visible,
  setVisible,
  selectedItem,
  setSelectedItem,
}) {
  const { user, refreshUser } = useAuth();
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const newWidth = width * 0.4;
  const newHeight = (newWidth * 4) / 5;
  const [loading, setLoading] = useState(false);
  // console.log("ModalForDelete selectedItem:", selectedItem);

  const handleDelete = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL_DEVICE}/api/post/delete`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.userData?.access_token}`,
        },
        body: JSON.stringify({ postId: selectedItem }),
      });
      const data = await response.json();
      if (response.ok) {
        ToastAndroid.show("Listing deleted successfully", ToastAndroid.SHORT);
      } else {
        ToastAndroid.show(
          data.message || "Error deleting listing",
          ToastAndroid.SHORT,
        );
      }
    } catch (error) {
      ToastAndroid.show("Error deleting listing", ToastAndroid.SHORT);
      console.error("Error deleting listing:", error);
    } finally {
      setLoading(false);
      setTimeout(() => {
        setVisible(false);
        setSelectedItem(null);
      }, 500);
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) await refreshUser(session);
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        setVisible(false);
        setSelectedItem(null);
      }}
    >
      <View className="flex-1 justify-center">
        <View
          style={{ width: width, gap: 24, paddingBottom: 44 }}
          className="absolute bottom-0 flex flex-col bg-black rounded-t-3xl px-4 py-6"
        >
          <View className="flex flex-col items-center gap-3">
            <Shredder size={70} color="white" strokeWidth={1.4} />
            <AppText
              style={{ width: width * 0.6 }}
              className="text-white text-xl font-semibold text-center"
            >
              Are you sure you want to delete this listing?
            </AppText>
          </View>
          <View className="flex flex-col gap-3 px-4">
            <TouchableHighlight
              disabled={loading}
              onPress={() => {
                handleDelete();
                setTimeout(() => {
                  setVisible(false);
                  setSelectedItem(null);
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
                setSelectedItem(null);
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
