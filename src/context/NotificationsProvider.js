import React, { createContext, useContext } from "react";
import useNotifications from "../hooks/useNotifications";

const NotificationsContext = createContext();

export function NotificationsProvider({ children }) {
  const notificationData = useNotifications();

  return (
    <NotificationsContext.Provider value={notificationData}>
      {children}
    </NotificationsContext.Provider>
  );
}

// 👇 global hook to access notification values anywhere
export function useNotificationsContext() {
  return useContext(NotificationsContext);
}
