import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Calendar, CalendarList, Agenda } from "react-native-calendars";

// Hardcoded category icons
const categoryIcons = {
  bike: "🛵",
  phone: "📱",
  shoes: "👟",
  bag: "🎒",
  watch: "⌚",
};

const Stats = () => {
  const [records, setRecords] = useState({}); // { '2025-12-07': [{type:'buy', category:'phone'}] }

  useEffect(() => {
    const loadRecords = async () => {
      const stored = await AsyncStorage.getItem("transactions");
      if (stored) setRecords(JSON.parse(stored));
    };
    loadRecords();
  }, []);

  // Prepare marked dates for calendar
  const markedDates = {};
  Object.keys(records).forEach((date) => {
    if (Array.isArray(records[date])) {
      const dots = records[date].map((item) => ({
        key: item.category + item.type,
        color: item.type === "buy" ? "#8254EE" : "#00FF85",
        selectedDotColor: "#FAFAFA",
      }));
      markedDates[date] = { dots };
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Stats</Text>
      <Text style={styles.subtitle}>Track your spending and investments</Text>

      <ScrollView>
        <Calendar
          style={styles.calendar}
          theme={{
            backgroundColor: "#1A1A1A",
            calendarBackground: "#1A1A1A",
            textSectionTitleColor: "#FAFAFA",
            dayTextColor: "#FAFAFA",
            monthTextColor: "#FAFAFA",
            todayTextColor: "#00FF85",
            arrowColor: "#FAFAFA",
            dotColor: "#00FF85",
            selectedDayBackgroundColor: "#8254EE",
          }}
          markingType={"multi-dot"}
          markedDates={markedDates}
        />

        <View style={styles.legend}>
          <Text style={styles.legendText}>🟣 Buy</Text>
          <Text style={styles.legendText}>🟢 Invest</Text>
        </View>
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
    marginBottom: 20,
  },
  calendar: {
    borderRadius: 16,
    marginBottom: 20,
  },
  legend: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  legendText: {
    color: "#FAFAFA",
    fontSize: 14,
  },
});
