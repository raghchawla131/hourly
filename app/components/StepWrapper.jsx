import React, { useEffect } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export default function StepWrapper({ onBack, step, totalSteps }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(step / totalSteps, { duration: 300 });
  }, [step]);

  const progressStyle = useAnimatedStyle(() => {
    return {
      width: `${progress.value * 75}%`,
    };
  });

  return (
    <View style={styles.headerRow}>
      <TouchableOpacity onPress={onBack}>
        <Ionicons name="arrow-back" size={28} color="#FAFAFA" />
      </TouchableOpacity>

      <View style={styles.progressBarWrapper}>
        <Animated.View style={[styles.progressBarFill, progressStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  progressBarWrapper: {
    flex: 1,
    height: 6,
    backgroundColor: "#333",
    borderRadius: 3,
    overflow: "hidden",
    marginLeft: 15,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#00FF85",
    borderRadius: 3,
  },
});
