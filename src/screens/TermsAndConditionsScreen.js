import {
  View,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { MoveLeft, Scroll } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { termsAndConditionsData } from "../data/termsAndConditions";

export default function TermsAndConditionsScreen() {
  const navigation = useNavigation();
  const { title, intro, sections } = termsAndConditionsData;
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
            Terms & Conditions
          </AppText>
        </View>
        <ScrollView
          contentContainerStyle={{ paddingBottom: 54 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex flex-col gap-4 mt-4">
            {/* Intro */}
            <AppText className="text-gray-400 text-sm mt-2 mb-6">
              {intro}
            </AppText>

            {/* Sections */}
            {sections.map((section) => (
              <View key={section.id} className="mb-6">
                {/* Section Title */}
                <AppText className="text-white text-lg font-medium mb-2">
                  {section.title}
                </AppText>

                {/* Section Content */}
                {section.content.map((item, index) => (
                  <View key={index} className="flex-row mb-2">
                    <AppText className="text-gray-400 mr-2">•</AppText>
                    <AppText className="text-gray-300 flex-1 text-sm leading-5">
                      {item}
                    </AppText>
                  </View>
                ))}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
