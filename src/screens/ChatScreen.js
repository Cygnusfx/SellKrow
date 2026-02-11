import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  TouchableHighlight,
  Image,
  ScrollView,
  FlatList,
  RefreshControl,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { MoveLeft, Scroll, Search } from "lucide-react-native";
import AppText from "../components/AppText";
import ChatCards from "../components/ChatCards";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../context/Supabase";
import ModalDeleteConvo from "../components/ModalDeleteConvo";

export default function ChatScreen() {
  const navigation = useNavigation();
  const { user, refreshUser } = useAuth();
  const [text, setText] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filteredConversations, setFilteredConversations] = useState([]);
  const [visible, setVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [anyMessage, setAnyMessage] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const [baseList, setBaseList] = useState([]);
  //console.log("Selected item in ChatScreen:", selectedItem);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) await refreshUser(session);
    } catch (error) {
      console.error("Error refreshing user data:", error);
    } finally {
      setIsRefreshing(false);
    }
  };
  //console.log("User in ChatScreen:", user);

  useEffect(() => {
    const isSender = user?.conversations?.some((convos) =>
      convos?.participants.some((convo) => convo.id === user?.id)
    );
    const anyMessage = user?.conversations?.filter((convo) =>
      convo.participants.some((p) => p.id === user?.id)
    );
    setAnyMessage(anyMessage);

    // console.log("Is sender in ChatScreen:", isSender);
  }, []);

  useEffect(() => {
    if (!user) return;

    const base = user.conversations?.filter((convo) =>
      convo.participants.some((p) => p.id === user?.id)
    );

    setBaseList(base);

    const search = text.trim().toLowerCase();

    const filtered = base.filter((convo) =>
      convo.participants
        .filter((p) => p.id !== user?.id)
        .some((p) => p.authorName?.toLowerCase().includes(search))
    );

    setFilteredConversations(filtered);
  }, [user, text]);

  //console.log("filteredConversations:", filteredConversations);

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ModalDeleteConvo
        visible={visible}
        setVisible={setVisible}
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
      />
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
        <View className="flex flex-row items-center gap-3 py-2 mb-2">
          {/* <View className="flex flex-col py-2 gap-3"> */}
          <TextInput
            style={{ height: 48 }}
            className="flex-1 text-white rounded-full bg-card2 px-4"
            placeholderTextColor="#999"
            onChangeText={setText}
            value={text}
            placeholder="Search People"
            multiline={false}
            numberOfLines={1}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          {/* <TouchableHighlight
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
          </TouchableHighlight> */}

          {/* </View> */}
        </View>
        {/* <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ flex: 0, maxHeight: "85%" }}
        > */}
        {/* <View className="flex flex-col gap-3 py-2">
            {user?.conversations?.map((convo, index) => {
              // check if current user is a participant
              const isParticipant = convo.participants.some(
                (p) => p.id === user?.id
              );

              if (!isParticipant) return null;

              return <ChatCards key={index} conversation={convo} />;
            })}
          </View> */}
        {anyMessage?.length === 0 && (
          <View className="flex justify-center items-center mt-20">
            <AppText className="text-white text-md">No messages found</AppText>
            <TouchableHighlight onPress={handleRefresh}>
              <AppText className="text-blue-500 text-md">Refresh</AppText>
            </TouchableHighlight>
          </View>
        )}
        <FlatList
          data={isFocused ? filteredConversations : baseList}
          keyExtractor={(item) => item.id?.toString()}
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
            />
          }
          renderItem={({ item }) => (
            <ChatCards
              conversation={item}
              setSelectedItem={setSelectedItem}
              setVisible={setVisible}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingBottom: 20 }}
        />
        {/* </ScrollView> */}
      </View>
    </SafeAreaView>
  );
}
