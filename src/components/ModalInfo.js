import {
  View,
  Text,
  TouchableHighlight,
  Dimensions,
  ScrollView,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Modal } from "react-native";

export default function ModalInfo({
  options,
  selectedField,
  visible,
  setVisible,
  setModalData,
}) {
  const { height, width } = Dimensions.get("window");
  const [modalVisible, setModalVisible] = useState(visible || false);
  const [selectedOption, setSelectedOption] = useState(null);
  useEffect(() => {
    setModalData(selectedOption);
  }, [selectedOption]);
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        // Handle modal close if needed
      }}
    >
      <View className="flex-1 justify-center items-center bg-[#1b1b1bc9]">
        <View
          style={{
            height: height * 0.5,
            width: width * 0.8,
            paddingBottom: 44,
          }}
          className="flex flex-col gap-5 bg-black rounded-xl px-4 py-4"
        >
          <Text className="text-white text-2xl font-medium mt-2">
            {selectedField}
          </Text>
          <ScrollView className="flex-1">
            <View className="flex flex-col gap-3 px-4">
              {options?.map((option, index) => (
                <TouchableHighlight
                  key={index}
                  onPress={() => {
                    setSelectedOption(option);
                    setVisible(false);
                  }}
                  className="rounded-lg"
                >
                  <Text className="text-white text-lg">{option}</Text>
                </TouchableHighlight>
              ))}
            </View>
          </ScrollView>
          <TouchableHighlight
            onPress={() => {
              setVisible(false);
            }}
            className="rounded-xl p-3 bg-blue-500 items-center justify-center mt-auto"
          >
            <Text className="text-white text-lg">Close</Text>
          </TouchableHighlight>
        </View>
      </View>
    </Modal>
  );
}
