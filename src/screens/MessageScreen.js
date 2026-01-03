import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  TouchableHighlight,
  ToastAndroid,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import React, { Activity, useEffect, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { MoveLeft, Scroll, Search, Send } from "lucide-react-native";
import AppText from "../components/AppText";
import { useNavigation } from "@react-navigation/native";
import MessageBubble from "../components/MessageBubble";
import { useSocket } from "../hooks/useSocket";
import { API_URL_DEVICE } from "@env";
import ModalForDelete from "../components/ModalForDelete";
import ModalDeleteConvo from "../components/ModalDeleteConvo";

export default function MessageScreen({ route }) {
  const { receiverId, user, postId } = route.params;
  const navigation = useNavigation();
  const [text, setText] = useState("");

  const scrollViewRef = useRef(null);
  const {
    initiateSocketConnection,
    sendMessagge,
    disconnectSocket,
    messages,
    setMessages,
    loading,
  } = useSocket();

  useEffect(() => {
    // Scroll to bottom when DM opens
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 0);
    initiateSocketConnection(receiverId, postId);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 0);
  }, [messages]);

  const handleSendMessage = () => {
    if (text.trim() === "") {
      ToastAndroid.show("Cannot send empty message", ToastAndroid.SHORT);
      return;
    }
    sendMessagge(text.trim());
    setText("");
  };

  const handleRemoveMessage = (messageId) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
  };

  // if (loading) {
  //   return (
  //     <View className="flex-1 justify-center items-center bg-background">
  //       <ActivityIndicator size="large" color="white" />
  //     </View>
  //   );
  // }

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : -30}
        // ↑ adjust this if toolbar/header exists
      >
        <View className="flex flex-col px-4">
          <View className="flex flex-row items-center py-2 gap-3">
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
                disconnectSocket();
                setMessages([]);
              }}
              className="overflow-hidden rounded-lg"
            >
              <MoveLeft size={40} color="white" strokeWidth={1.5} />
            </TouchableOpacity>
            <View className="flex flex-row items-center gap-3">
              <View
                style={{ width: 50, height: 50 }}
                className="bg-red-400 rounded-full "
              >
                <Image
                  source={{ uri: user?.avatarUrl }}
                  style={{
                    resizeMode: "cover",
                    height: 50,
                    width: 50,
                  }}
                  className="rounded-full"
                />
              </View>
              <AppText className="text-white text-2xl font-medium">
                {user?.authorName}
              </AppText>
            </View>
          </View>
        </View>
        {loading && messages ? (
          <View className="flex justify-center items-center bg-background">
            <ActivityIndicator size="large" color="white" />
          </View>
        ) : (
          <ScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={false}
            style={{ flex: 1, marginBottom: 110 }}
          >
            <View style={{ flex: 0 }} className="flex flex-col px-4 py-3 gap-1">
              {messages.map((msg, index) => (
                <MessageBubble
                  key={index}
                  msg={msg}
                  onDelete={handleRemoveMessage}
                />
              ))}
            </View>
          </ScrollView>
        )}
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            minHeight: 0,
            alignItems: "flex-start",
            paddingBottom: 50,
          }}
          className="flex flex-row items-center px-4 gap-2 bg-background py-4"
        >
          {/* <View className="flex flex-row items-center gap-3"> */}
          {/* <View className="flex flex-col py-2 gap-3"> */}
          <TextInput
            style={{ minHeight: 40, maxHeight: 100 }}
            className="flex-1 text-white rounded-full bg-card px-4"
            placeholderTextColor="#999"
            onChangeText={setText}
            value={text}
            placeholder="Type a message"
            multiline={true}
            numberOfLines={4}
          />
          <TouchableHighlight
            style={{}}
            onPress={() => {
              handleSendMessage();
              // setIsVisibleExpanded(true);
            }}
            className="rounded-full"
          >
            <View className="flex flex-row gap-2 justify-center items-center bg-blue-500 rounded-full h-12 w-12 p-3 ">
              <Send name="send" size={22} color="white" />
            </View>
          </TouchableHighlight>

          {/* </View> */}
          {/* </View> */}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
