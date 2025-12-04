import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const router = useRouter();

  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");

  useEffect(() => {
    const loadData = async () => {
      const stored = await AsyncStorage.getItem("userData");
      if (stored) {
        const data = JSON.parse(stored);
        setMonthlyIncome(String(data.monthlyIncome || ""));
        setHoursPerDay(String(data.hoursPerDay || ""));
        setDaysPerWeek(String(data.daysPerWeek || ""));
      }
    };
    loadData();
  }, []);

  const saveData = async () => {
    const userData = {
      monthlyIncome: Number(monthlyIncome),
      hoursPerDay: Number(hoursPerDay),
      daysPerWeek: Number(daysPerWeek),
      currency: "INR",
    };
    await AsyncStorage.setItem("userData", JSON.stringify(userData));
    await AsyncStorage.setItem("hasOnboarded", "true");
    router.replace("(tabs)/Home");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#1A1A1A" }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 70 }}
      >
        {/* Top Header */}
        <View style={styles.headerWrapper}>
          <Text style={styles.header}>Profile Settings</Text>
          <View style={styles.headerAccent} />
        </View>

        {/* Monthly Income */}
        <View style={styles.card}>
          <Text style={styles.label}>Monthly Salary (INR)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter monthly income"
            placeholderTextColor="#777"
            value={monthlyIncome}
            onChangeText={setMonthlyIncome}
            keyboardType="numeric"
          />
        </View>

        {/* Work Hours Per Day */}
        <View style={styles.card}>
          <Text style={styles.label}>Work Hours Per Day</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 8"
            placeholderTextColor="#777"
            value={hoursPerDay}
            onChangeText={setHoursPerDay}
            keyboardType="numeric"
          />
        </View>

        {/* Work Days Per Week */}
        <View style={styles.card}>
          <Text style={styles.label}>Work Days Per Week</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 5"
            placeholderTextColor="#777"
            value={daysPerWeek}
            onChangeText={setDaysPerWeek}
            keyboardType="numeric"
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={saveData}>
          <Text style={styles.saveButtonText}>Save Settings</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  headerWrapper: {
    marginBottom: 25,
    marginTop: 10,
  },
  header: {
    color: "#FAFAFA",
    fontSize: 30,
    fontWeight: "800",
  },
  headerAccent: {
    width: 150,
    height: 4,
    backgroundColor: "#00FF85",
    borderRadius: 10,
    marginTop: 6,
  },

  /* Card Container */
  card: {
    backgroundColor: "#262626",
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
    borderColor: "#333",
    borderWidth: 1,

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },

  label: {
    color: "#FAFAFA",
    fontSize: 15,
    marginBottom: 10,
    opacity: 0.9,
  },

  input: {
    backgroundColor: "#1F1F1F",
    borderColor: "#8254EE",
    borderWidth: 1.2,
    borderRadius: 12,
    padding: 14,
    color: "#FAFAFA",
    fontSize: 16,
  },

  saveButton: {
    backgroundColor: "#00FF85",
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 10,

    shadowColor: "#00FF85",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
    elevation: 5,
  },

  saveButtonText: {
    textAlign: "center",
    color: "#1A1A1A",
    fontSize: 18,
    fontWeight: "800",
  },
});
