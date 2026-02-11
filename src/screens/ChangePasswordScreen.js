import {
  View,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ToastAndroid,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Eye, EyeClosed, MoveLeft, Scroll } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { termsAndConditionsData } from "../data/termsAndConditions";
import { API_URL_DEVICE } from "@env";
import { supabase } from "../context/Supabase";

export default function ChangePasswordScreen() {
  const { user } = useAuth();
  const navigation = useNavigation();
  const { title, intro, sections } = termsAndConditionsData;
  const [showPassword, setShowPassword] = useState({
    confirm: false,
    new: false,
  });
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    password: null,
    newPassword: null,
    confirmPassword: null,
  });

  const PASSWORD_FIELDS = [
    { label: "Current Password", key: "password", visibilityKey: null },
    { label: "New Password", key: "newPassword", visibilityKey: "new" },
    {
      label: "Confirm Password",
      key: "confirmPassword",
      visibilityKey: "confirm",
    },
  ];

  const togglePasswordVisibility = (type) => {
    setShowPassword((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  const handleSubmit = async () => {
    try {
      setLoading(true);
      if (
        !formData.password ||
        !formData.newPassword ||
        !formData.confirmPassword
      ) {
        ToastAndroid.show("Please fill in all fields.", ToastAndroid.SHORT);
        return;
      }
      if (formData.newPassword !== formData.confirmPassword) {
        ToastAndroid.show("New passwords do not match.", ToastAndroid.SHORT);
        return;
      }
      const { data, error } = await supabase.auth.updateUser({
        password: formData.newPassword,
      });
      if (error) {
        throw new Error(error.message);
      }

      const response = await fetch(
        `${API_URL_DEVICE}/api/change_password/update`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user?.userData?.access_token}`,
          },
          body: JSON.stringify({
            email: user.email,
            currentPassword: formData.password,
            newPassword: formData.newPassword,
          }),
        },
      );
    } catch (error) {
      ToastAndroid.show(
        "An error occurred while changing password.",
        ToastAndroid.SHORT,
      );
    } finally {
      setLoading(false);
      setFormData({
        password: null,
        newPassword: null,
        confirmPassword: null,
      });
      ToastAndroid.show("Password changed successfully!", ToastAndroid.SHORT);
    }
  };
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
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
          <AppText className="text-white text-2xl font-medium">
            Change Password
          </AppText>
        </View>
        {/* <ScrollView
          contentContainerStyle={{ paddingBottom: 54 }}
          showsVerticalScrollIndicator={false}
        > */}
        <View className="flex flex-col py-4 gap-3">
          <View className="flex flex-col ">
            <AppText className="text-white text-md leading-11 pb-2">
              Update Your Password.
            </AppText>
          </View>
          <View className="flex flex-col justify-center gap-3 ">
            {PASSWORD_FIELDS.map(({ label, key, visibilityKey }) => (
              <View key={key} className="flex flex-col justify-center relative">
                <TextInput
                  value={formData[key]}
                  onChangeText={(value) => handleChange(key, value)}
                  placeholder={label.toUpperCase()}
                  placeholderTextColor="#999"
                  style={{ borderColor: "#444" }}
                  className="text-white bg-card2 px-6 py-6 rounded-full text-lg"
                  secureTextEntry={
                    visibilityKey ? !showPassword[visibilityKey] : true
                  }
                />

                {visibilityKey &&
                  (showPassword[visibilityKey] ? (
                    <Eye
                      onPress={() => togglePasswordVisibility(visibilityKey)}
                      style={{
                        position: "absolute",
                        right: 20,
                        top: "50%",
                        transform: [{ translateY: "-50%" }],
                      }}
                      color="white"
                      size={20}
                    />
                  ) : (
                    <EyeClosed
                      onPress={() => togglePasswordVisibility(visibilityKey)}
                      style={{
                        position: "absolute",
                        right: 20,
                        top: "50%",
                        transform: [{ translateY: "-50%" }],
                      }}
                      color="white"
                      size={20}
                    />
                  ))}
              </View>
            ))}
          </View>
          <View
            style={{ marginTop: 30 }}
            className="mb-14 flex flex-col items-center justify-center gap-3"
          >
            <TouchableOpacity
              disabled={loading}
              onPress={() => {
                handleSubmit();
              }}
              className="bg-listBut w-full py-5 rounded-full items-center justify-center"
            >
              {loading ? (
                <ActivityIndicator size="small" color="#ffffff" />
              ) : (
                <AppText
                  style={{ fontFamily: "PoppinsMedium" }}
                  className="text-white text-lg"
                >
                  Confirm!
                </AppText>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* </ScrollView> */}
      </View>
    </SafeAreaView>
  );
}
