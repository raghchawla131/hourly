import { View, Text, StyleSheet, ScrollView } from "react-native";
import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

const Stats = () => {
  const [transactions, setTransactions] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      const loadTransactions = async () => {
        const stored = await AsyncStorage.getItem("transactions");
        if (!stored) return;
        const parsed = JSON.parse(stored);
        parsed.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
        setTransactions(parsed);
      };
      loadTransactions();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Stats</Text>
      <Text style={styles.subtitle}>Track your spending and investments</Text>

      <ScrollView style={{ marginTop: 20 }}>
        {transactions.length === 0 && (
          <Text style={{ color: "#888", textAlign: "center", marginTop: 20 }}>
            No transactions yet.
          </Text>
        )}

        {transactions.map((item, idx) => (
          <View key={idx} style={styles.transactionCard}>
            <Text style={styles.category}>
              {item.icon} {item.category}
            </Text>
            <Text style={styles.type}>
              Type: {item.type === "buy" ? "🟣 Buy" : "🟢 Invest"}
            </Text>
            <Text style={styles.amount}>Amount: ₹{item.amount}</Text>
            <Text style={styles.dates}>
              {new Date(item.startDate).toLocaleDateString()} →{" "}
              {new Date(item.endDate).toLocaleDateString()}
            </Text>
            <Text style={styles.hours}>
              Work Hours: {item.calculatedHours} hrs
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Stats;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    color: "#FAFAFA",
    fontSize: 32,
    fontWeight: "800",
  },
  subtitle: {
    color: "#888",
    fontSize: 16,
    marginTop: 4,
  },
  transactionCard: {
    backgroundColor: "#262626",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#333",
  },
  category: { color: "#FAFAFA", fontSize: 16, fontWeight: "700" },
  type: { color: "#00FF85", marginTop: 4 },
  amount: { color: "#FAFAFA", marginTop: 4 },
  dates: { color: "#888", marginTop: 2, fontSize: 12 },
  hours: { color: "#FAFAFA", marginTop: 2, fontSize: 12 },
});
