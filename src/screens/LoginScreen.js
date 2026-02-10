import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  TextInput,
  StatusBar,
  Alert,
  ActivityIndicator,
  Modal,
} from "react-native";
import React, { useState } from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Eye, EyeClosed, EyeOff, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const navigation = useNavigation();
  const { login, loginLoading } = useAuth();
  const { width, height } = Dimensions.get("window");
  const [showPassword, setShowPassword] = useState(false);
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    authorName: null,
    username: null,
    email: null,
    password: null,
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value.trim(),
    }));
  };

  const handleLogin = async () => {
    try {
      await login(formData.email, formData.password); // context handles everything
    } catch (err) {
      console.error(err);
      Alert.alert("Login Failed", err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <StatusBar barStyle="light-content" translucent={true} />
      <SafeAreaView edges={["top"]} className="flex-1 bg-background">
        {loginLoading && (
          <Modal
            animationType="slide"
            transparent={true}
            visible={loginLoading}
            onRequestClose={() => {
              setVisible(false);
            }}
          >
            <View className="flex-1 items-center justify-center bg-[#00000094]">
              {loginLoading && (
                <ActivityIndicator size="small" color="#ffffff" />
              )}
            </View>
          </Modal>
        )}
        <View className="flex flex-col px-4 py-4">
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            className="overflow-hidden "
          >
            <View
              style={{ width: 140 }}
              className="flex flex-row items-center justify-center py-2 gap-3 rounded-full bg-card2 "
            >
              <MoveLeft size={40} color="white" strokeWidth={1.5} />
              <AppText className="text-white text-2xl font-medium">
                Back
              </AppText>
            </View>
          </TouchableOpacity>
        </View>
        <View className="flex flex-col px-4 py-4 z-30 gap-3 flex-1">
          <AppText className="text-white text-5xl font-medium">
            Welcome Back!
          </AppText>

          <AppText className="text-location text-xl mb-4 leading-6">
            You've been missed! Log in to continue exploring great deals and
            opportunities.
          </AppText>
          <View className="flex flex-col justify-center gap-3">
            {["email", "password"].map((field) => (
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

          <View className="mt-auto mb-10 flex flex-col items-center justify-center gap-3">
            <TouchableOpacity
              onPress={() => handleLogin()}
              className="bg-listBut w-full py-5 rounded-full items-center justify-center"
            >
              {loginLoading ? (
                <ActivityIndicator size="small" color="#ffffff" />
              ) : (
                <AppText
                  style={{ fontFamily: "PoppinsMedium" }}
                  className="text-white text-lg"
                >
                  Let's Go
                </AppText>
              )}
            </TouchableOpacity>

            <View className="flex flex-row justify-center items-center gap-1">
              <AppText className="text-location text-sm font-regular">
                By logging in, you agree to our
              </AppText>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate("TermsAndConditions");
                }}
              >
                <AppText
                  style={{ fontFamily: "PoppinsSemiBold" }}
                  className="text-white text-sm font-medium"
                >
                  Terms & Conditions
                </AppText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}
