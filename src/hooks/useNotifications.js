import { useEffect, useRef, useState } from "react";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import { Platform, Alert } from "react-native";

// Show notifications while the app is foregrounded
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowList: true,
  }),
});

export default function useNotifications() {
  const [expoPushToken, setExpoPushToken] = useState(null);
  const [notification, setNotification] = useState(null);
  const notificationListener = useRef();
  const responseListener = useRef();

  // ---------------------------------------------------------------------------
  // INITIALIZE NOTIFICATIONS
  // ---------------------------------------------------------------------------
  useEffect(() => {
    // Ask permissions + get push token
    registerForPushNotificationsAsync().then((token) => {
      if (token) setExpoPushToken(token);
    });

    // Listener: app is foreground and receives a notification
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notif) => {
        setNotification(notif);
      });

    // Listener: user taps on a notification
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        //console.log("User interacted with a notification:", response);
      });

    return () => {
      Notifications.removeNotificationSubscription(
        notificationListener.current
      );
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  // ---------------------------------------------------------------------------
  // SEND LOCAL NOTIFICATION
  // ---------------------------------------------------------------------------
  const sendLocalNotification = async ({ title, body, data }) => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
        },
        trigger: null, // immediate
      });
    } catch (err) {
      //console.log("Local notification error:", err);
    }
  };

  // ---------------------------------------------------------------------------
  // REGISTER FOR PUSH TOKEN
  // ---------------------------------------------------------------------------
  const registerForPushNotificationsAsync = async () => {
    let token;

    if (!Device.isDevice) {
      alert("Physical device required for push notifications.");
      return null;
    }

    // Check permissions
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Failed to get push token!");
      return null;
    }

    try {
      const tokenResponse = await Notifications.getExpoPushTokenAsync();
      token = tokenResponse.data;
      //console.log("Expo Push Token:", token);
    } catch (err) {
      //console.log("Push token error:", err);
    }

    // Android setup
    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }

    return token;
  };

  // ---------------------------------------------------------------------------
  // RETURN EVERYTHING
  // ---------------------------------------------------------------------------
  return {
    expoPushToken, // Save this to your backend
    notification, // Last received notification
    sendLocalNotification, // Call for local notifs
  };
}
