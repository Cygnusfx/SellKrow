import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "./Supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_URL_DEVICE } from "@env";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user) {
          const safeUser = {
            id: session.user.id,
            session: session,
            email: session.user.email,
            user_metadata: session.user.user_metadata,
          };

          // 🔥 fetch backend user
          const response = await fetch(`${API_URL_DEVICE}/api/users/getUser`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              authorization: `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({
              email: session.user.email,
            }),
          });

          const backend_json = await response.json();

          const mergedUser = {
            ...backend_json.user,
            userData: {
              id: safeUser.id,
              access_token: safeUser.session.access_token,
            },
          };

          setUser(mergedUser);
          await AsyncStorage.setItem("user", JSON.stringify(mergedUser));
        } else {
          const storedUser = await AsyncStorage.getItem("user");
          if (storedUser) setUser(JSON.parse(storedUser));
        }
      } catch (err) {
        console.log("Error restoring session:", err);
      } finally {
        setLoading(false);
      }
    };

    loadSession();

    // 🔥 Also update inside onAuthStateChange
    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          const safeUser = {
            id: session.user.id,
            session: session,
            email: session.user.email,
            user_metadata: session.user.user_metadata,
          };

          const response = await fetch(`${API_URL_DEVICE}/api/user/getUser`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              // authorization: `Bearer ${session.access_token}`, // ✅ FIXED
            },
            body: JSON.stringify({
              email: session.user.email,
            }),
          });

          const backend_json = await response.json();

          const mergedUser = {
            ...backend_json.user,
            userData: {
              id: safeUser.id,
              access_token: safeUser.session.access_token,
            },
          };

          setUser(mergedUser);
          await AsyncStorage.setItem("user", JSON.stringify(mergedUser));
        } else {
          setUser(null);
          await AsyncStorage.removeItem("user");
        }
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const refreshUser = async (sessionParam) => {
    // console.log("refreshUser called", sessionParam);
    try {
      let session = sessionParam;
      if (!session) {
        const { data } = await supabase.auth.getSession();
        session = data.session;
      }
      if (!session?.user) return;

      // console.log("Refreshing user data...", session);

      const safeUser = {
        id: session.user.id,
        email: session.user.email,
        user_metadata: session.user.user_metadata,
      };

      const response = await fetch(`${API_URL_DEVICE}/api/user/getUser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ email: session.user.email }),
      });

      const backend_json = await response.json();

      const mergedUser = {
        ...backend_json.user,
        userData: {
          id: safeUser.id,
          access_token: session.access_token,
        },
      };

      setUser(mergedUser);
      await AsyncStorage.setItem("user", JSON.stringify(mergedUser));
    } catch (err) {
      console.log("Error refreshing user:", err);
    }
  };

  const login = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      console.log("Login data:", data);
      if (error) throw error;
      let access_token = data.session?.access_token;
      const safeUser = {
        session: { access_token: access_token },
        id: data.user.id,
        email: data.user.email,
        // user_metadata: data.user.user_metadata,
      };

      const response = await fetch(`${API_URL_DEVICE}/api/user/getUser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // authorization: `Bearer ${data.session?.access_token}`,
        },
        body: JSON.stringify({
          email,
        }),
      });

      const backend_json = await response.json();

      const user = {
        ...backend_json.user,
        userData: {
          id: safeUser.id,
          access_token: safeUser.session.access_token,
        },
      };

      setUser(user);
      await AsyncStorage.setItem("user", JSON.stringify(user));
      return user;
    } catch (err) {
      console.error("Login failed:", err.message);
      throw err;
    }
  };

  // Logout using Supabase Auth
  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (err) {
      console.error("Logout failed:", err.message);
    } finally {
      setUser(null);
      await AsyncStorage.removeItem("user");
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
