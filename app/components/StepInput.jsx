import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function StepInput({ label, value, onChange, placeholder }) {
  return (
    <View>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.textInput}
        keyboardType="numeric"
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#888888"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputLabel: {
    fontSize: 32,
    fontWeight: "700",
    color: "#FAFAFA",
    marginVertical: 20,
  },
  textInput: {
    backgroundColor: "#262626",
    borderWidth: 1,
    borderColor: "#8254EE",
    borderRadius: 16,
    padding: 16,
    marginTop: 10,
    marginBottom: 30,
    fontSize: 22,
    color: "#FAFAFA",
  },
});
