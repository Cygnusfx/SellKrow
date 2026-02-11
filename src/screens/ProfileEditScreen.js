import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  TextInput,
  TouchableHighlight,
  ToastAndroid,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Camera, MoveLeft } from "lucide-react-native";
import AppText from "../components/AppText";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { API_URL_DEVICE } from "@env";
import { supabase } from "../context/Supabase";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system/legacy";

export const pickImage = async (
  user,
  setImage,
  setUploadedUrl,
  refreshUser
) => {
  const permissionResult =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permissionResult.granted) {
    Alert.alert(
      "Permission required",
      "Permission to access the media library is required."
    );
    return;
  }

  let result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.6,
    base64: false,
    allowsMultipleSelection: false,
  });

  //console.log(result.assets);

  if (!result.canceled) {
    setImage(result.assets[0]);
    uploadImage(user, result.assets[0], setUploadedUrl, refreshUser);
  }
};

const uploadImage = async (user, image, setUploadedUrl, refreshUser) => {
  try {
    const userId = user.userData?.id;

    const fileExt = image.mimeType?.split("/").pop() || "jpg";
    const filePath = `${userId}/posts/${Date.now()}.${fileExt}`;
    const folderPath = `${userId}/posts`;
    // 🔥 Step 4: Remove any existing avatar.* before uploading
    const { data: listData, error: listError } = await supabase.storage
      .from("avatar")
      .list(folderPath);

    if (listError) {
      console.error("Error listing existing files:", listError);
    }

    if (listData?.length) {
      const filesToDelete = listData.map(
        (file) => `${folderPath}/${file.name}`
      );

      const { error: deleteError } = await supabase.storage
        .from("avatar")
        .remove(filesToDelete);

      if (deleteError) {
        console.error("Delete error:", deleteError);
      } else {
        //console.log("✅ Old avatar(s) deleted:", filesToDelete);
      }
    }

    //console.log("Uploading:", filePath);

    const base64 = await FileSystem.readAsStringAsync(image.uri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    // ✅ Convert base64 to Uint8Array (Supabase compatible)
    const byteArray = Uint8Array.from(atob(base64), (char) =>
      char.charCodeAt(0)
    );

    const { error } = await supabase.storage
      .from("avatar")
      .upload(filePath, byteArray, {
        contentType: image.mimeType,
        upsert: true,
      });

    if (error) {
      console.error("Upload error:", error);
      throw error;
    }

    const { data } = supabase.storage.from("avatar").getPublicUrl(filePath);

    setUploadedUrl(data.publicUrl);
    const response = fetch(`${API_URL_DEVICE}/api/user/update_avatar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user?.userData?.access_token}`,
      },
      body: JSON.stringify({
        avatarUrl: data.publicUrl,
        email: user?.email,
      }),
    });
    ToastAndroid.show("Profile picture updated!", ToastAndroid.SHORT);

    return data.publicUrl;
  } catch (err) {
    console.error("Error uploading image:", err);
    ToastAndroid.show(
      `Image upload failed: ${err.message}`,
      ToastAndroid.SHORT
    );
    return null;
  } finally {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session) await refreshUser(session);
  }
};

export default function ProfileEditScreen() {
  const { user, refreshUser } = useAuth();
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const [image, setImage] = useState({});
  const [uploadedUrl, setUploadedUrl] = useState(null);
  const [isValid, setIsValid] = useState(false); // Assume validation is done elsewhere
  const [formData, setFormData] = useState({
    name: null,
    username: null,
    description: null,
  });
  //console.log("uploadedUrl:", uploadedUrl);

  const handleChange = (field, value) => {
    if (field === "username") {
      // Simple validation: username must be at least 3 characters
      value = value.replace(/\s+/g, ""); // Remove spaces
      setIsValid(value.length >= 3);
    }
    if (field === "name") {
      // Simple validation: name must be at least 3 characters
      value = value.replace(/\s+/g, ""); // Remove spaces
      setIsValid(value.length >= 3);
    }
    if (field === "description") {
      // Simple validation: description must be at least 3 characters
      // value = value.replace(/\s+/g, ""); // Remove spaces
      setIsValid(value.length >= 3);
    }
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const { name, username, description } = formData;
      const response = fetch(`${API_URL_DEVICE}/api/user/update`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.userData?.access_token}`,
        },
        body: JSON.stringify({
          authorName: name,
          username: username,
          description: description,
          email: user?.email,
        }),
      });
      ToastAndroid.show("Profile updated successfully!", ToastAndroid.SHORT);

      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) await refreshUser(session);
      navigation.goBack();
    } catch (error) {
      ToastAndroid.show(
        "An error occurred while saving changes: " + error.message,
        ToastAndroid.SHORT
      );
      console.error("Error in ProfileEditScreen handleSubmit:", error);
    }
  };

  const deleteImage = async (user) => {
    try {
      const userId = user.userData?.id;

      const folderPath = `${userId}/posts`;

      const { data: listData, error: listError } = await supabase.storage
        .from("avatar")
        .list(folderPath);

      if (listError) {
        console.error("Error listing existing files:", listError);
      }

      if (listData?.length) {
        const filesToDelete = listData.map(
          (file) => `${folderPath}/${file.name}`
        );

        const { error: deleteError } = await supabase.storage
          .from("avatar")
          .remove(filesToDelete);

        if (deleteError) {
          console.error("Delete error:", deleteError);
        } else {
          //console.log("✅ Old avatar(s) deleted:", filesToDelete);
        }
      }
      const response = fetch(`${API_URL_DEVICE}/api/user/update_avatar`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.userData?.access_token}`,
        },
        body: JSON.stringify({
          avatarUrl: null,
          email: user?.email,
        }),
      });
      ToastAndroid.show("Profile picture deleted!", ToastAndroid.SHORT);
    } catch (error) {
      console.error("Error in deleteImage:", error);

      ToastAndroid.show(
        "Error deleting profile picture" + error.message,
        ToastAndroid.SHORT
      );
    } finally {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) await refreshUser(session);
      navigation.goBack();
    }
  };
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 70}
        // ↑ adjust this if toolbar/header exists
      >
        <View className="flex flex-col px-4 py-4">
          <View className="flex flex-row items-center py-2 gap-3">
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}
              className="overflow-hidden rounded-lg"
            >
              <MoveLeft size={40} color="white" strokeWidth={1.5} />
            </TouchableOpacity>
            <AppText
              style={{ fontFamily: "PoppinsMedium" }}
              className="text-white text-2xl"
            >
              Profile Edit
            </AppText>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 150 }}
          >
            <View className="flex flex-col items-center justify-center">
              <View>
                <TouchableOpacity
                  onPress={() => {
                    pickImage(user, setImage, setUploadedUrl, refreshUser);
                  }}
                  className="overflow-hidden rounded-lg"
                >
                  {!uploadedUrl && !image.uri && !user?.avatarUrl ? (
                    <View
                      style={{
                        width: width * 0.3,
                        height: width * 0.3,
                        borderRadius: 50,
                      }}
                      className="rounded-full bg-black border-2 border-dashed border-gray-500 flex items-center justify-center"
                    >
                      <Camera size={40} color="white" strokeWidth={1.5} />
                    </View>
                  ) : (
                    <View
                      style={{
                        width: width * 0.3,
                        height: width * 0.3,
                        borderRadius: 50,
                      }}
                      className="rounded-full "
                    >
                      <Image
                        source={{ uri: uploadedUrl || user?.avatarUrl }}
                        style={{
                          resizeMode: "cover",
                          height: width * 0.3,
                          width: width * 0.3,
                        }}
                        className="rounded-full "
                      />
                    </View>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    deleteImage(user, setImage, setUploadedUrl, refreshUser);
                  }}
                  className="overflow-hidden rounded-lg"
                >
                  <AppText className="text-red-500 text-xl text-center mt-2">
                    Delete
                  </AppText>
                </TouchableOpacity>
              </View>

              <View className=" w-full flex flex-col gap-3 justify-center mt-6">
                {["name", "username", "description"].map((field) => (
                  <View key={field}>
                    <AppText key={field} className="text-white text-lg mb-1">
                      {field.charAt(0).toUpperCase() + field.slice(1)}
                    </AppText>
                    <TextInput
                      value={formData[field]}
                      onChangeText={(value) => handleChange(field, value)}
                      placeholder={`${field === "username" ? `@${user?.username}` : field === "name" ? user?.authorName : field === "description" ? user?.description : ""}`}
                      placeholderTextColor="#999"
                      style={{ borderColor: "#444" }}
                      className=" text-white bg-card2 px-6 py-4 rounded-full text-lg"
                    />
                  </View>
                ))}
                <TouchableHighlight
                  disabled={!isValid}
                  onPress={() => {
                    handleSubmit();
                  }}
                  className={`rounded-full mt-4 p-4 ${isValid ? "bg-listBut" : "bg-gray-500"} items-center justify-center`}
                >
                  <AppText className="text-white text-lg font-medium">
                    Save edit
                  </AppText>
                </TouchableHighlight>
              </View>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
