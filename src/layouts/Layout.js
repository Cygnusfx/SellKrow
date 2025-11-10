import { View, Text, StatusBar, TouchableWithoutFeedback } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Feather from "@expo/vector-icons/Feather";
import HomeScreen from "../screens/HomeScreen.js";
import ListingScreen from "../screens/ListingScreen.js";
import ProfileStack from "./ProfileStack.js";
import { House, List, MessageCircle, Plus, User } from "lucide-react-native";
import ChatStack from "./ChatStack.js";
import CategoryStack from "./CategoryStack.js";

export default function Layout() {
  const Tab = createBottomTabNavigator();

  const HomeIcon = ({ focused, title }) => {
    return <House size={26} color="white" strokeWidth={focused ? 2.4 : 2} />;
  };
  const ListingIcon = ({ focused, title }) => {
    return <List size={26} color="white" strokeWidth={focused ? 2.4 : 2} />;
  };
  const ProfileIcon = ({ focused, title }) => {
    return <User size={26} color="white" strokeWidth={focused ? 2.4 : 2} />;
  };
  const ChatIcon = ({ focused, title }) => {
    return (
      <MessageCircle size={26} color="white" strokeWidth={focused ? 2.4 : 2} />
    );
  };
  const SellingIcon = ({ focused, title }) => {
    return (
      <View className={`${!focused ? "bg-listBut" : "bg-green-500"} p-3 rounded-full`}>
        <Plus size={26} color="white" />
      </View>
    );
  };
  return (
    <>
      <StatusBar barStyle="auto" />
      <Tab.Navigator
        screenOptions={{
          tabBarHideOnKeyboard: true,
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor: "#141414",
            borderTopColor: "#737373",
            paddingTop: 14,
            height: 90,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused }) => {
              return <HomeIcon focused={focused} title="Home" />;
            },
          }}
        />
        <Tab.Screen
          name="Chat"
          component={ChatStack}
          options={{
            tabBarIcon: ({ focused }) => {
              return <ChatIcon focused={focused} title="Chat" />;
            },
          }}
        />
        <Tab.Screen
          name="Category"
          component={CategoryStack}
          options={{
            tabBarIcon: ({ focused }) => {
              return <SellingIcon focused={focused} title="Category" />;
            },
          }}
        />
        <Tab.Screen
          name="Listings"
          component={ListingScreen}
          options={{
            tabBarIcon: ({ focused }) => {
              return <ListingIcon focused={focused} title="Listings" />;
            },
          }}
        />
        <Tab.Screen
          name="ProfileStack"
          component={ProfileStack}
          options={{
            tabBarIcon: ({ focused }) => {
              return <ProfileIcon focused={focused} title="Profile" />;
            },
          }}
        />
      </Tab.Navigator>
    </>
  );
}
