// app/components/Frame.js
import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Frame({ children, scrollable = true, style }) {
  const Content = scrollable ? ScrollView : View;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Content
        contentContainerStyle={[styles.container, style]}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </Content>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f9f9f9", // default background for most apps
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20, // general horizontal margin
    paddingTop: 20, // top margin below status bar
    paddingBottom: 20, // bottom padding for scrollable content
  },
});
