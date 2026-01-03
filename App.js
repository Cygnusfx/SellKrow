import { NavigationContainer } from "@react-navigation/native";
import "./global.css";
import { useEffect, useState } from "react";
import { Text } from "react-native";
import { useFonts } from "expo-font";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import StackNavigator from "./src/layouts/StackNavigator";
import AuthStack from "./src/layouts/AuthStack";
import { Provider as PaperProvider, MD3DarkTheme } from "react-native-paper";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
  NotificationsProvider,
  useNotificationsContext,
} from "./src/context/NotificationsProvider";
import * as Notifications from "expo-notifications";
import { useSocket } from "./src/hooks/useSocket";

function RootNavigator() {
  const { user } = useAuth();
  const { sendLocalNotification } = useNotificationsContext();
  const { socket } = useSocket();
  const [fontsLoaded] = useFonts({
    Poppins: require("./assets/fonts/Poppins-Regular.ttf"),
    PoppinsMedium: require("./assets/fonts/Poppins-Medium.ttf"),
    PoppinsSemiBold: require("./assets/fonts/Poppins-SemiBold.ttf"),
    PoppinsBold: require("./assets/fonts/Poppins-Bold.ttf"),
  });
  if (Text.defaultProps == null) {
    Text.defaultProps = {};
  }
  Text.defaultProps.style = { fontFamily: "Poppins" };

  useEffect(() => {
    socket?.connect();

    socket?.on("connect", () => {
      console.log("SOCKET CONNECTED:", socket.id);
    });

    socket?.on("dm_notification", (data) => {
      // console.log("GLOBAL NOTIFICATION:", data);

      setTimeout(() => {
        sendLocalNotification({
          title: data.name || "New Message",
          body: data.messagePreview,
          data: { screen: "MessageScreen" },
        });
      }, 300);
    });

    return () => {
      socket?.off("dm_notification");
      socket?.disconnect();
    };
  }, []);

  useEffect(() => {
    // 1. Handler - REQUIRED for foreground banner
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });

    // 2. Request permission
    Notifications.requestPermissionsAsync();

    // 3. Create Android channel
    Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.MAX,
    });
  }, []);

  return (
    <NavigationContainer>
      <SafeAreaProvider>
        <PaperProvider theme={MD3DarkTheme}>
          {user ? <StackNavigator /> : <AuthStack />}
        </PaperProvider>
      </SafeAreaProvider>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NotificationsProvider>
          <RootNavigator />
        </NotificationsProvider>
      </GestureHandlerRootView>
    </AuthProvider>
  );
}
