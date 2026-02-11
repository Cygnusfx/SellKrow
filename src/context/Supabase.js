import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "@env";

// const ExpoSecureStoreAdapter = {
//   getItem: async (key) => {
//     return await SecureStore.getItemAsync(key);
//   },
//   setItem: async (key, value) => {
//     await SecureStore.setItemAsync(key, value);
//   },
//   removeItem: async (key) => {
//     await SecureStore.deleteItemAsync(key);
//   },
// };

const AsyncStorageAdapter = {
  getItem: async (key) => {
    return await AsyncStorage.getItem(key);
  },
  setItem: async (key, value) => {
    await AsyncStorage.setItem(key, value);
  },
  removeItem: async (key) => {
    await AsyncStorage.removeItem(key);
  },
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorageAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
