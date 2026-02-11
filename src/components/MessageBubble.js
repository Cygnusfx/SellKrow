import {
  View,
  Text,
  Pressable,
  Vibration,
  TouchableOpacity,
  Modal,
  ToastAndroid,
} from "react-native";
import React, { use, useEffect, useState } from "react";
import AppText from "./AppText";
import { useAuth } from "../context/AuthContext";
import { SkipBack, Trash2 } from "lucide-react-native";
import { API_URL_DEVICE } from "@env";
import { useSocket } from "../hooks/useSocket";

export default function MessageBubble({ msg, onDelete }) {
  const { user } = useAuth();
  const { deleteMessage } = useSocket();
  const [selectedItem, setSelectedItem] = useState(null);
  // console.log("MessageBubble selectedItem:", selectedItem);

  const [isVisible, setIsVisible] = useState(false);
  // console.log("MessageBubble msg:", msg);
  const [isSender, setIsSender] = useState(null);
  useEffect(() => {
    setIsSender(msg?.senderId === user?.id);
  }, [msg]);
  // console.log("Is sender:", isSender);

  const formatTime = (isoString) => {
    const date = new Date(isoString);

    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const handleDelete = async () => {
    try {
      // const response = await fetch(`${API_URL_DEVICE}/api/msg/delete`, {
      //   method: "DELETE",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ messageId: msg.id }),
      // });
      // const data = await response.json();
      // if (response.ok) {
      //   ToastAndroid.show("Message unsent", ToastAndroid.SHORT);
      //   if (onDelete) {
      //     onDelete(msg.id); // remove from UI
      //   }
      // }
      deleteMessage(msg.id);
      if (onDelete) {
        onDelete(msg.id); // remove from UI
      }
      ToastAndroid.show("Message unsent", ToastAndroid.SHORT);
    } catch (error) {
      console.error("Error deleting message:", error);
    } finally {
      setIsVisible(false);
      setSelectedItem(null);
    }
  };

  return (
    <Pressable
      onLongPress={() => {
        if (isSender) {
          Vibration.vibrate(50);
          // console.log("Long press!");
          setIsVisible(!isVisible);
          setSelectedItem(msg.id);
        }
      }}
      delayLongPress={300}
    >
      <View
        style={{
          alignSelf: isSender ? "flex-end" : "flex-start",
          borderTopLeftRadius: 16,
          borderBottomLeftRadius: isSender ? 16 : 0,
          borderBottomRightRadius: isSender ? 0 : 16,
          borderTopRightRadius: 16,
          paddingTop: 8,
          paddingBottom: 4,
          maxWidth: "80%",
        }}
        className={`flex px-4  ${isSender ? "bg-message" : "bg-card2"} `}
      >
        {isVisible && (
          <Modal
            animationType="none"
            transparent={true}
            visible={isVisible}
            onRequestClose={() => {
              setIsVisible(false);
              setSelectedItem(null);
            }}
          >
            <View className="flex-1 items-center justify-center">
              <View
                style={{ width: 200, gap: 24 }}
                className=" flex flex-col bg-card2 rounded-3xl px-4 py-6 gap-4"
              >
                <AppText
                  style={{
                    fontFamily: "Poppins-Regular",
                    textAlign: "left",
                  }}
                  className="text-location text-xs "
                >
                  Today: {formatTime(msg.timestamp || msg.createdAt)}
                </AppText>
                <TouchableOpacity
                  onPress={() => {
                    handleDelete();
                  }}
                  activeOpacity={0.7}
                >
                  <View className="flex flex-row gap-2 justify-center items-center py-3 bg-card rounded-lg">
                    <Trash2 size={20} color="#ef4444" />
                    <AppText
                      style={{
                        fontFamily: "Poppins-Regular",
                        marginBottom: 4,
                        textAlign: "center",
                      }}
                      className="text-red-500 text-md mt-2 "
                    >
                      Unsend
                    </AppText>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        )}

        <AppText
          style={{
            fontFamily: "Poppins-Regular",
            marginBottom: 4,
            textAlign: "left",
          }}
          className="text-white text-md"
        >
          {msg.text}
        </AppText>
        <AppText
          style={{
            fontFamily: "Poppins-Regular",
            textAlign: isSender ? "right" : "left",
          }}
          className="text-white text-xs"
        >
          {formatTime(msg.timestamp || msg.createdAt)}
        </AppText>
      </View>
    </Pressable>
  );
}
