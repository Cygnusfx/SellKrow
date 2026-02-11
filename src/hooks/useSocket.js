import { io } from "socket.io-client";
import { API_URL_DEVICE } from "@env";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect, useRef } from "react";

let socket;
let conversation;
export const useSocket = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]); // <-- store messages
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  //   const [conversation, setConversation] = useState(null);
  const [conversationId, setConversationId] = useState(null);

  // useEffect(() => {
  //   socket?.on("message_deleted", ({ messageId }) => {
  //     setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
  //   });

  //   return () => socket?.off("message_deleted");
  // }, []);

  useEffect(() => {
    fetchMessages(false);
  }, [conversationId]);

  const initiateSocketConnection = (receiverId, postId) => {
    socket = io(`${API_URL_DEVICE}`, {
      auth: {
        user: {
          senderId: user?.id,
          receiverId: receiverId,
          postId: postId,
        },
        token: "your_jwt_token",
      },
      transports: ["websocket"], // RN needs websocket only
    });
    socket?.on("convo_created", (data) => {
      // console.log("Conversation created:", data);
      conversation = data;
      setConversationId(data.conversation.id);
      // fetchMessages();
    });
    socket?.on("message_sent", (data) => {
      // console.log("Message sent ack", data);
      const msg = {
        text: data.message.text,
        senderId: data.message.senderId,
        status: "sent",
        timestamp: data.timestamp,
        id: data.id,
      };
      setMessages((prev) => [...prev, msg]);
    });
    socket?.on("dm_notification", (data) => {
      // console.log("New DM received:", data);
      const msg = {
        text: data.messagePreview,
        senderId: data.from,
        status: "received",
        timestamp: data.timestamp,
        id: data.messageId,
      };
      setMessages((prev) => [...prev, msg]);
    });
    socket?.on("deleted_text_notification", (data) => {
      // console.log("Message deleted ack:", data);
      setMessages((prev) => prev.filter((msg) => msg.id !== data.messageId));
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
      // console.log("Socket disconnected");
    }
  };

  const deleteMessage = (messageId) => {
    socket?.emit("delete_message", { messageId });
  };

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${API_URL_DEVICE}/api/chats?conversationId=${conversation?.conversation?.id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user?.userData?.access_token}`,
          },
        },
      );
      const data = await response.json();
      setMessages(data[0].messages);
      // console.log("Fetched messages:", data);
    } catch (error) {
      ToastAndroid.show("Failed to fetch messages", ToastAndroid.SHORT);
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };
  // const fetchMessages = async (loadMore = false) => {
  //   if (loading) return;

  //   try {
  //     setLoading(true);

  //     const url =
  //       `${API_URL_DEVICE}/api/chats?conversationId=${conversation?.conversation?.id}` +
  //       (cursor && loadMore ? `&cursor=${cursor}` : "") +
  //       `&limit=20`;

  //     const response = await fetch(url, {
  //       method: "GET",
  //       headers: { "Content-Type": "application/json" },
  //     });

  //     const data = await response.json();

  //     const newMessages = data.messages;
  //     const nextCursor = data.nextCursor;

  //     if (loadMore) {
  //       // loading OLDER messages → append at bottom of array
  //       setMessages((prev) => [...prev, ...newMessages]);
  //     } else {
  //       // first load → replace list
  //       setMessages(newMessages);
  //     }

  //     setCursor(nextCursor);
  //     setHasMore(nextCursor !== null);
  //   } catch (error) {
  //     console.error("Error fetching messages:", error);
  //     ToastAndroid.show("Failed to fetch messages", ToastAndroid.SHORT);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return {
    initiateSocketConnection,
    sendMessagge,
    disconnectSocket,
    messages,
    conversationId,
    socket,
    setMessages,
    deleteMessage,
    hasMore,
    loading,
    fetchMessages,
  };
};
