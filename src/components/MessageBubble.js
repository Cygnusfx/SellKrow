import { View, Text } from "react-native";
import React, { use, useEffect, useState } from "react";
import AppText from "./AppText";
import { useAuth } from "../context/AuthContext";

export default function MessageBubble({ msg }) {
  const { user } = useAuth();
  //   console.log("MessageBubble msg:", msg);
  const [isSender, setIsSender] = useState(null);
  useEffect(() => {
    setIsSender(msg?.senderId === user?.id);
  }, [msg]);
  // console.log("Is sender:", isSender);
  return (
    <View
      style={{
        alignSelf: isSender ? "flex-end" : "flex-start",
      }}
      className={`flex px-4 py-3 ${isSender ? "bg-blue-500" : "bg-card2"} rounded-xl`}
    >
      <AppText
        style={{
          fontFamily: "Poppins-Regular",
          textAlign: "right",
        }}
        className="text-white text-md"
      >
        {msg.text}
      </AppText>
    </View>
  );
}
