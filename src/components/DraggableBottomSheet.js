import React, { useRef, useState } from "react";
import { Animated, PanResponder, Dimensions, View } from "react-native";

const { height } = Dimensions.get("window");

export default function DraggableBottomSheet({ children }) {
  const INITIAL = height * 0.45;
  const TOP = height * 0.1;
  const FULL = 0;

  const [contentHeight, setContentHeight] = useState(0);

  const VISIBLE_HEIGHT = height ;

  // ⭐ Dynamic MAX_UP
  const MAX_UP = Math.min(0, VISIBLE_HEIGHT - contentHeight);

  const translateY = useRef(new Animated.Value(INITIAL)).current;
  const lastPosition = useRef(INITIAL);

  const pan = PanResponder.create({
    onStartShouldSetPanResponder: () => true,

    onPanResponderMove: (e, gesture) => {
      let newPos = lastPosition.current + gesture.dy;

      if (newPos > INITIAL) newPos = INITIAL;
      if (newPos < MAX_UP) newPos = MAX_UP;

      translateY.setValue(newPos);
    },

    onPanResponderRelease: (e, gesture) => {
      let finalPos = lastPosition.current + gesture.dy;

      if (finalPos > INITIAL) finalPos = INITIAL;
      if (finalPos < MAX_UP) finalPos = MAX_UP;

      if (finalPos >= FULL && finalPos <= INITIAL) {
        const snapPoints = [INITIAL, TOP, FULL];
        finalPos = snapPoints.reduce((prev, curr) =>
          Math.abs(curr - finalPos) < Math.abs(prev - finalPos) ? curr : prev
        );
      }

      lastPosition.current = finalPos;

      Animated.timing(translateY, {
        toValue: finalPos,
        duration: 400,
        useNativeDriver: true,
      }).start();
    },
  });

  return (
    <Animated.View
      {...pan.panHandlers}
      style={{
        position: "absolute",
        width: "100%",
        height: VISIBLE_HEIGHT,
        transform: [{ translateY }],
        zIndex: 40,
      }}
    >
      <View onLayout={(e) => setContentHeight(e.nativeEvent.layout.height)}>
        {children}
      </View>
    </Animated.View>
  );
}
