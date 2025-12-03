import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function StepWrapper({ onBack, step, totalSteps }) {
  return (
    <View style={styles.headerRow}>
      <TouchableOpacity onPress={onBack}>
        <Ionicons name="arrow-back" size={28} color="#FAFAFA" />
      </TouchableOpacity>

      <View style={styles.progressBarWrapper}>
        <View
          style={[
            styles.progressBarFill,
            { width: `${(step / totalSteps) * 100}%` },
          ]}
        />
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
