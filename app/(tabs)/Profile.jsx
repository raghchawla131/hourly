import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Keyboard,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { TouchableWithoutFeedback } from "react-native-web";

const currencySymbols = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

export default function Profile() {
  const router = useRouter();

  const [currency, setCurrency] = useState("INR");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const clearAllData = async () => {
    try {
      await AsyncStorage.clear(); // Clears everything in AsyncStorage
      // Reset local state
      setCurrency("INR");
      setMonthlyIncome("");
      setHoursPerDay("");
      setDaysPerWeek("");
      alert("All app data cleared!");
    } catch (e) {
      console.log("Error clearing storage:", e);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      const stored = await AsyncStorage.getItem("userData");
      if (stored) {
        const data = JSON.parse(stored);
        setCurrency(data.currency || "INR");
        setMonthlyIncome(String(data.monthlyIncome || ""));
        setHoursPerDay(String(data.hoursPerDay || ""));
        setDaysPerWeek(String(data.daysPerWeek || ""));
      }
    };
    loadData();
  }, []);

  const saveData = async () => {
    const userData = {
      currency,
      monthlyIncome: Number(monthlyIncome),
      hoursPerDay: Number(hoursPerDay),
      daysPerWeek: Number(daysPerWeek),
    };
    await AsyncStorage.setItem("userData", JSON.stringify(userData));
    router.replace("(tabs)/Home");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#1A1A1A" }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 70 }}
      >
        <View style={styles.headerWrapper}>
          <Text style={styles.header}>Profile Settings</Text>
          <View style={styles.headerAccent} />
        </View>

        {/* Currency Selection (Dropdown) */}
        <View style={styles.card}>
          <Text style={styles.label}>Currency</Text>

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowDropdown(!showDropdown)}
          >
            <Text style={styles.dropdownText}>
              {currencySymbols[currency]} {currency}
            </Text>
          </TouchableOpacity>

          {showDropdown && (
            <View style={styles.dropdownList}>
              {["INR", "USD", "EUR", "GBP"].map((c) => (
                <TouchableOpacity
                  key={c}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setCurrency(c);
                    setShowDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>
                    {currencySymbols[c]} {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Monthly Income */}
        <View style={styles.card}>
          <Text style={styles.label}>
            Monthly Salary ({currencySymbols[currency]})
          </Text>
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
        <TouchableOpacity
          style={[
            styles.saveButton,
            { backgroundColor: "#FF4444", marginTop: 12 },
          ]}
          onPress={clearAllData}
        >
          <Text style={[styles.saveButtonText, { color: "#FAFAFA" }]}>
            Reset App Data
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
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

  card: {
    backgroundColor: "#262626",
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#333",
    elevation: 4,
  },

  label: {
    color: "#FAFAFA",
    fontSize: 15,
    marginBottom: 10,
    opacity: 0.9,
  },

  /* Currency Styling */
  currencyOption: {
    padding: 12,
    backgroundColor: "#1F1F1F",
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#333",
  },
  currencyActive: {
    backgroundColor: "#00FF85",
    borderColor: "#00FF85",
  },
  currencyText: {
    color: "#FAFAFA",
    fontSize: 16,
  },
  currencyTextActive: {
    color: "#1A1A1A",
    fontWeight: "700",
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
    elevation: 5,
  },
  saveButtonText: {
    textAlign: "center",
    color: "#1A1A1A",
    fontSize: 18,
    fontWeight: "800",
  },
  /* Dropdown */
  dropdown: {
    backgroundColor: "#1F1F1F",
    borderColor: "#333",
    borderWidth: 1.2,
    borderRadius: 12,
    padding: 14,
  },
  dropdownText: {
    color: "#FAFAFA",
    fontSize: 16,
  },

  dropdownList: {
    backgroundColor: "#1F1F1F",
    borderColor: "#333",
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 8,
    overflow: "hidden",
  },

  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  dropdownItemText: {
    color: "#FAFAFA",
    fontSize: 16,
  },
});
