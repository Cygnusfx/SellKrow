import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  TouchableHighlight,
  Image,
  ScrollView,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { MoveLeft, Scroll, Search } from "lucide-react-native";
import AppText from "../components/AppText";
import ChatCards from "../components/ChatCards";
import { useAuth } from "../context/AuthContext";

export default function ChatScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [text, setText] = useState("");
  // console.log("User in ChatScreen:", user);

  useEffect(() => {
    const isSender = user?.conversations?.some((convos) =>
      convos?.participants.some((convo) => convo.id === user?.id)
    );
    // console.log("Is sender in ChatScreen:", isSender);
  }, []);

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="flex flex-col px-4">
        <View className="flex flex-row items-center py-2 gap-3">
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            className="overflow-hidden rounded-lg"
          >
            <MoveLeft size={40} color="white" strokeWidth={1.5} />
          </TouchableOpacity>
          <AppText className="text-white text-2xl font-medium">Message</AppText>
        </View>
        <View className="flex flex-row items-center gap-3 py-2">
          {/* <View className="flex flex-col py-2 gap-3"> */}
          <TextInput
            className="flex-1 h-12 text-white rounded-full bg-card2 px-4"
            placeholderTextColor="#999"
            onChangeText={setText}
            value={text}
            placeholder="Search People"
            multiline={false}
            numberOfLines={1}
          />
          <TouchableHighlight
            style={{}}
            onPress={() => {
              // handleSearch();
              // setIsVisibleExpanded(true);
            }}
            className="rounded-full"
          >
            <View className="flex flex-row gap-2 justify-center items-center bg-blue-500 rounded-full h-12 w-12 p-3 ">
              <Search name="bell" size={22} color="white" />
            </View>
          </TouchableHighlight>

          {/* </View> */}
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ flex: 0, maxHeight: "85%",  }}
        >
          <View className="flex flex-col gap-3 py-2">
            {user?.conversations?.map((convo, index) => {
              // check if current user is a participant
              const isParticipant = convo.participants.some(
                (p) => p.id === user?.id
              );

              if (!isParticipant) return null;

              return <ChatCards key={index} conversation={convo} />;
            })}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
