import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  TextInput,
  StatusBar,
  Alert,
} from "react-native";
import React, { useState } from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Eye, EyeClosed, EyeOff, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { supabase } from "../context/Supabase";
import { useAuth } from "../context/AuthContext";
import { API_URL_DEVICE } from "@env";

export default function RegisterScreen() {
  const { login } = useAuth();
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: null,
    username: null,
    email: null,
    password: null,
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const { name, username, email, password } = formData;

      if (!name || !email || !password) {
        Alert.alert("Error", "Please fill in all required fields.");
        return;
      }
      const { data, error } = await supabase.auth.signUp({ email, password });

      if (error) throw error;
      // console.log("Supabase signUp data:", data);

      const response = await fetch(`${API_URL_DEVICE}/api/register/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }

      // Auto-login after signup
      await login(email, password);

      // Alert.alert("Success", "User registered and logged in!");
      setFormData({ name: null, username: null, email: null, password: null });
    } catch (error) {
      console.error("Error registering user:", error);
      Alert.alert("Error", error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <StatusBar barStyle="light-content" translucent={true} />
      <SafeAreaView edges={["top"]} className="flex-1 bg-background">
        <View className="flex flex-col px-4 py-4">
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            className="overflow-hidden "
          >
            <View
              style={{ width: 140 }}
              className="flex-row items-center justify-center py-2 gap-3 rounded-full bg-card2 "
            >
              <MoveLeft size={40} color="white" strokeWidth={1.5} />
              <AppText
                style={{ fontFamily: "PoppinsMedium" }}
                className="text-white text-2xl"
              >
                Back
              </AppText>
            </View>
          </TouchableOpacity>
        </View>
        <View className="flex flex-col px-4 py-4 z-30 gap-3 flex-1">
          <View className="flex flex-col ">
            <AppText className="text-white text-5xl leading-11 pb-2">
              Create Your Account To Start Selling.
            </AppText>
          </View>

          <AppText
            style={{ fontFamily: "PoppinsMedium" }}
            className="text-location text-xl mb-4 leading-6"
          >
            Your journey to effortless selling begins here.
          </AppText>
          <View className="flex flex-col justify-center gap-3">
            {["name", "email", "password"].map((field) => (
              <View key={field} className="flex flex-col justify-center">
                <TextInput
                  value={formData[field]}
                  onChangeText={(value) => handleChange(field, value)}
                  placeholder={`${field.toUpperCase()}`}
                  placeholderTextColor="#999"
                  style={{ borderColor: "#444" }}
                  className="text-white bg-card2 px-6 py-6 rounded-full text-lg"
                  secureTextEntry={
                    field === "password" && !showPassword ? true : false
                  }
                />
                {field === "password" ? (
                  showPassword ? (
                    <Eye
                      onPress={() => setShowPassword(!showPassword)}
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
                      onPress={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        right: 20,
                        top: "50%",
                        transform: [{ translateY: "-50%" }],
                      }}
                      color="white"
                      size={20}
                    />
                  )
                ) : null}
              </View>
            ))}
          </View>

          <View className="mt-auto mb-14 flex flex-col items-center justify-center gap-3">
            <TouchableOpacity
              onPress={() => {
                handleSubmit();
              }}
              className="bg-listBut w-full py-5 rounded-full items-center justify-center"
            >
              <AppText
                style={{ fontFamily: "PoppinsMedium" }}
                className="text-white text-lg"
              >
                Let's Go
              </AppText>
            </TouchableOpacity>
            <AppText
              style={{ fontFamily: "PoppinsMedium" }}
              className="text-location text-sm font-regular self-center"
            >
              By registering, you agree to our Terms & Conditions.
            </AppText>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}
