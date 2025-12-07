import { io } from "socket.io-client";
import { API_URL_DEVICE } from "@env";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect, useRef } from "react";
import { useNotificationsContext } from "../context/NotificationsProvider";

let socket;
let conversation;
export const useSocket = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]); // <-- store messages
  const { sendLocalNotification } = useNotificationsContext();
  //   const [conversation, setConversation] = useState(null);
  const [conversationId, setConversationId] = useState(null);
  const initiateSocketConnection = (receiverId) => {
    socket = io(`${API_URL_DEVICE}`, {
      auth: {
        user: {
          senderId: user?.id,
          receiverId: receiverId,
        },
        token: "your_jwt_token",
      },
      transports: ["websocket"], // RN needs websocket only
    });
    socket?.on("convo_created", (data) => {
      console.log("Conversation created:", data);
      conversation = data;
      setConversationId(data.conversation.id);
      fetchMessages();
    });
    socket?.on("message_sent", (data) => {
      console.log("Message sent ack", data);
      const msg = {
        text: data.message.text,
        senderId: data.message.senderId,
        status: "sent",
        timeStamp: data.timestamp,
      };
      setMessages((prev) => [...prev, msg]);
    });
    socket?.on("dm_notification", (data) => {
      setTimeout(() => {
        sendLocalNotification({
          title: data.name,
          body: data.messagePreview,
          data: { screen: "MessageScreen" },
        });
      }, 300); // 300ms delay fixes uninitialized handler
      console.log("New DM received:", data);
      const msg = {
        text: data.messagePreview,
        senderId: data.from,
        status: "received",
        timeStamp: data.timestamp,
      };
      setMessages((prev) => [...prev, msg]);
    });
  };

  const sendMessagge = (message) => {
    socket?.emit("send_message", {
      conversationId: conversation?.conversation.id,
      text: message,
    });
  };

  const disconnectSocket = () => {
    if (socket) {
      socket.disconnect();
      console.log("Socket disconnected");
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await fetch(
        `${API_URL_DEVICE}/api/chats?conversationId=${conversation?.conversation?.id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();
      setMessages(data[0].messages);
      console.log("Fetched messages:", data);
    } catch (error) {
      ToastAndroid.show("Failed to fetch messages", ToastAndroid.SHORT);
      console.error("Error fetching messages:", error);
    }
  };

  return {
    initiateSocketConnection,
    sendMessagge,
    disconnectSocket,
    messages,
    conversationId,
  };
};
