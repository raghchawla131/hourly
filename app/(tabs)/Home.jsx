import {
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Modal,
} from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const categories = [
  { name: "Phone", icon: "📱" },
  { name: "Shoes", icon: "👟" },
  { name: "Bike", icon: "🏍️" },
  { name: "Clothes", icon: "👕" },
  { name: "Gaming", icon: "🎮" },
  { name: "Accessories", icon: "🎒" },
  { name: "Laptop", icon: "💻" },
  { name: "Headphones", icon: "🎧" },
];

const Home = () => {
  const [amount, setAmount] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");

  const [category, setCategory] = useState(categories[0].name);

  const [visible, setVisible] = useState(false);
  const [calculatedHours, setCalculatedHours] = useState(0);
  const [investmentProjections, setInvestmentProjections] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const load = async () => {
      const stored = await AsyncStorage.getItem("userData");
      if (!stored) return;

      const data = JSON.parse(stored);
      setMonthlyIncome(String(data.monthlyIncome || ""));
      setHoursPerDay(String(data.hoursPerDay || ""));
      setDaysPerWeek(String(data.daysPerWeek || ""));
    };
    load();
  }, []);

  const calculate = () => {
    if (!amount || !monthlyIncome || !hoursPerDay || !daysPerWeek) return;

    const weeklyHours = Number(hoursPerDay) * Number(daysPerWeek);
    const monthlyHours = weeklyHours * 4.33;
    const hourlyWage = Number(monthlyIncome) / monthlyHours;

    const workHours = Number(amount) / hourlyWage;
    const oneDecimal = Math.floor(workHours * 10) / 10; // 1 decimal
    setCalculatedHours(oneDecimal);

    // Opportunity cost projections
    const principal = Number(amount);
    const rate = 0.11; // 11% annual return
    const years = [5, 10, 15, 20];
    const projections = years.map((n) =>
      (principal * Math.pow(1 + rate, n)).toFixed(2)
    );
    setInvestmentProjections(projections);

    setVisible(true);
  };

  const saveTransaction = async (type) => {
    const stored = await AsyncStorage.getItem("transactions");
    const data = stored ? JSON.parse(stored) : [];
    data.push({
  amount: Number(amount),
  category,
  icon: categories.find((c) => c.name === category).icon,
  type, // "buy" or "invest"
  date: new Date().toISOString(),
  calculatedHours, // hours needed to earn this
  startDate: new Date().toISOString(),
  endDate: new Date(new Date().getTime() + (calculatedHours / Number(hoursPerDay)) * 24 * 60 * 60 * 1000).toISOString()
});

    await AsyncStorage.setItem("transactions", JSON.stringify(data));
    setVisible(false);
    setAmount("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Hourly</Text>
      <Text style={styles.subtitle}>See the true cost of your spending</Text>

      <View style={styles.inputSection}>
        <Text style={styles.inputLabel}>Enter Amount</Text>
        <View style={styles.inputBox}>
          <Text style={styles.currency}>₹</Text>
          <TextInput
            style={styles.textInput}
            placeholder="0"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={amount}
            onChangeText={(v) => setAmount(v.replace(/[^0-9]/g, ""))}
          />
        </View>

        <Text style={[styles.inputLabel, { marginTop: 20 }]}>Select Category</Text>
        <View style={styles.categoryRow}>
          {categories.map((c) => (
            <TouchableOpacity
              key={c.name}
              style={[
                styles.categoryBtn,
                category === c.name && { borderColor: "#00FF85", borderWidth: 2 },
              ]}
              onPress={() => setCategory(c.name)}
            >
              <Text style={styles.categoryText}>{c.icon} {c.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.calculateBtn} onPress={calculate}>
          <Text style={styles.calculateText}>Calculate</Text>
        </TouchableOpacity>
      </View>

      <Modal transparent visible={visible} animationType="slide">
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPressOut={() => setVisible(false)}
        >
          <View style={styles.popoverContainer} pointerEvents="box-none">
            <View style={styles.popover}>
              <Text style={styles.popHeader}>Cost Breakdown</Text>

              <Text style={styles.popHours}>{calculatedHours} hours</Text>
              <Text style={styles.popSub}>Equivalent Work Time</Text>

              <View style={styles.divider} />

              <Text style={styles.suggestionTitle}>Opportunity Cost</Text>
              <Text style={styles.suggestionText}>
                If invested at 11% annual return:
              </Text>
              {[5, 10, 15, 20].map((year, idx) => (
                <Text key={year} style={styles.projectionRow}>
                  <Text style={styles.projectionYear}>{year} years → </Text>
                  <Text style={styles.projectionValue}>
                    ₹{investmentProjections[idx]}
                  </Text>
                </Text>
              ))}

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.buyBtn}
                  onPress={() => saveTransaction("buy")}
                >
                  <Text style={styles.buyText}>Buy</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.investBtn}
                  onPress={() => saveTransaction("invest")}
                >
                  <Text style={styles.investText}>Invest</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={() => setVisible(false)}>
                <Text style={styles.closeBtn}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: { color: "#FAFAFA", fontSize: 32, fontWeight: "800" },
  subtitle: { color: "#888", marginTop: 4, fontSize: 16 },
  inputSection: { marginTop: 40 },
  inputLabel: { color: "#FAFAFA", fontSize: 18, marginBottom: 10 },
  inputBox: {
    backgroundColor: "#262626",
    borderWidth: 1.5,
    borderColor: "#8254EE",
    padding: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  currency: { color: "#FAFAFA", fontSize: 18, marginRight: 6 },
  textInput: { color: "#FAFAFA", fontSize: 18, flex: 1 },
  calculateBtn: {
    backgroundColor: "#00FF85",
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 20,
  },
  calculateText: {
    color: "#1A1A1A",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "700",
  },
  categoryRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 8 },
  categoryBtn: {
    backgroundColor: "#262626",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  categoryText: { color: "#FAFAFA", fontSize: 14 },
  popoverContainer: { flex: 1, justifyContent: "flex-end", paddingHorizontal: 0, paddingBottom: 0 },
  overlay: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.6)" },
  popover: { backgroundColor: "#262626", padding: 22, borderTopLeftRadius: 20, borderTopRightRadius: 20, borderWidth: 1, borderColor: "#333" },
  popHeader: { color: "#FAFAFA", fontSize: 22, fontWeight: "700" },
  popHours: { color: "#00FF85", fontSize: 40, fontWeight: "700", marginTop: 10 },
  popSub: { color: "#888", fontSize: 14, marginTop: 4 },
  divider: { height: 1, backgroundColor: "#333", marginVertical: 20 },
  suggestionTitle: { color: "#FAFAFA", fontSize: 18, fontWeight: "700" },
  suggestionText: { color: "#888", fontSize: 15, marginTop: 6 },
  projectionRow: { fontSize: 16, marginTop: 6 },
  projectionYear: { color: "#888888" },
  projectionValue: { color: "#00FF85", fontWeight: "700" },
  actionRow: { flexDirection: "row", marginTop: 30, gap: 12 },
  buyBtn: { flex: 1, backgroundColor: "#8254EE", paddingVertical: 14, borderRadius: 14 },
  buyText: { textAlign: "center", color: "#FAFAFA", fontSize: 16, fontWeight: "600" },
  investBtn: { flex: 1, backgroundColor: "#00FF85", paddingVertical: 14, borderRadius: 14 },
  investText: { textAlign: "center", color: "#1A1A1A", fontSize: 16, fontWeight: "700" },
  closeBtn: { color: "#888", textAlign: "center", marginTop: 20, fontSize: 14 },
});
