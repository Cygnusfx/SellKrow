import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TouchableHighlight,
  TouchableWithoutFeedback,
} from "react-native";
import React from "react";
import AppText from "./AppText";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";

export default function ChatCards({ conversation }) {
  const navigation = useNavigation();
  const { user } = useAuth();
  const receiver = conversation?.participants?.find((p) => p.id !== user?.id);
  console.log("Receiver in ChatCards:", receiver);
  return (
    <TouchableWithoutFeedback
      onPress={() => {
        const user = {
          authorName: receiver?.authorName,
          avatarUrl: receiver?.avatarUrl,
        };
        navigation.navigate("MessageScreen", {
          receiverId: receiver?.id,
          user,
        });
      }}
    >
      <View
        style={{ gap: 40 }}
        className="flex flex-row items-center bg-card2 rounded-xl p-3"
      >
        <View
          style={{ width: 110, height: 90 }}
          className="relative bg-green-400 rounded-lg "
        >
          <Image
            source={require("../../assets/car.png")}
            style={{
              resizeMode: "cover",
              height: 90,
              width: 110,
            }}
            className="rounded-xl "
          />
          <View
            style={{ width: 60, height: 60, right: -24, bottom: 0 }}
            className="absolute rounded-full "
          >
            <Image
              source={{ uri: receiver?.avatarUrl }}
              style={{
                resizeMode: "cover",
                height: 60,
                width: 60,
                borderRadius: 30,
              }}
            />
          </View>
        </View>
        <View>
          <AppText className="text-white text-2xl font-medium">
            {receiver?.authorName}
          </AppText>
          {/* <AppText className="text-location text-md">Hey! How are you?</AppText> */}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
