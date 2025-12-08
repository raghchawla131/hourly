# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.


I’m building a personal finance app that shows the real cost of any purchase in terms of a user’s work time.
Instead of saying “₹2000” or “$50,” the app tells users things like:

“This costs you 4.8 hours of work.”

“This month you spent 18 work-hours.”

“Your wishlist = 53 work-hours (≈ 7 days).”

Core Features

Income-based work-time calculator
User enters their country, salary, and working hours per week.
The app converts any price into:

Working hours

Working days

% of monthly income

Automatic region & currency handling
User can choose INR / USD / EUR / GBP / AUD etc.
App uses a free currency API.

Product barcode scanner
User scans a barcode → app instantly shows the work-hours cost of the product.

Wishlist with total work-time summary
Users can add items they want.
App aggregates total hours required.

Weekly & monthly insights
Examples:

“You spent 3.2 days worth this month.”

“This week you used 18 work-hours.”

Social share screenshots
Auto-generated images like:
“Bought AirPods = 9.2 work-hours.”

# 🎨 Hourly App - Charcoal Dark Theme Palette (Gen Z Focus)

This palette uses a deep charcoal base with high-saturation neon accents (Electric Lime and Vivid Violet) to create a modern, high-contrast, and visually striking dark theme.

| UI Role | Color Name | Hex Code | Purpose & Usage |
| :--- | :--- | :--- | :--- |
| **Primary Background** | Deep Charcoal | `#1A1A1A` | Main application canvas. Provides a rich, non-fatiguing dark backdrop. |
| **Secondary Surface** | Smoky Card | `#262626` | Used for cards, modal containers, and elevated data blocks. Creates visual depth. |
| **Primary Text** | Crisp White | `#FAFAFA` | Main headings, key metrics, and standard body text. Ensures maximum readability. |
| **Accent 1 (Time/Goal)** | **Electric Lime** | `#00FF85` | **Primary Call-to-Action (CTA) color.** Used for the main calculated metric (work-hours), positive stats, and action buttons. |
| **Accent 2 (Spent/Cost)** | **Vivid Violet** | `#8254EE` | Secondary accent. Used for input borders, subtle outlines, high-cost alerts, or total spent amounts. |
| **Subtle Text/Dividers** | Soft Gray | `#888888` | Footnotes, placeholders, secondary labels, and muted dividers. |

---

## 👩‍💻 Application Styling Notes

1.  **Button Contrast:** For maximum pop, ensure the **Electric Lime** (`#00FF85`) buttons use **Deep Charcoal** (`#1A1A1A`) for the text color.
2.  **Input Focus:** The `TextInput` background should be **Smoky Card** (`#262626`) with a border/focus state using **Vivid Violet** (`#8254EE`).


<!-- calander idea -->

<!-- import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Calendar } from "react-native-calendars";

const Stats = () => {
  const [markedDates, setMarkedDates] = useState({});

  useEffect(() => {
    const loadTransactions = async () => {
      const stored = await AsyncStorage.getItem("transactions");
      if (!stored) return;

      const transactions = JSON.parse(stored);
      const tempMarked = {};

      transactions.forEach((item) => {
        const start = new Date(item.startDate);
        const end = new Date(item.endDate);

        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
          const dateStr = d.toISOString().split("T")[0];

          if (!tempMarked[dateStr]) tempMarked[dateStr] = { dots: [] };

          tempMarked[dateStr].dots.push({
            key: item.category + item.type + dateStr,
            color: item.type === "buy" ? "#8254EE" : "#00FF85",
            type: item.type,
          });
        }
      });

      setMarkedDates(tempMarked);
    };

    loadTransactions();
  }, []);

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
          }}
          dayComponent={({ date, state }) => {
            const dateStr = date.dateString;
            const transactionsOnDay = markedDates[dateStr]?.dots || [];

            return (
              <View style={{ alignItems: "center", justifyContent: "center" }}>
                <Text
                  style={{
                    color: state === "disabled" ? "#555" : "#FAFAFA",
                    fontWeight:
                      dateStr === new Date().toISOString().split("T")[0]
                        ? "700"
                        : "400",
                  }}
                >
                  {date.day}
                </Text>

                {/* Stamp overlay */}
                {transactionsOnDay.map((item, idx) => (
                  <View
                    key={item.key}
                    style={{
                      position: "absolute",
                      top: -2,
                      marginLeft: idx * 28 - ((transactionsOnDay.length - 1) * 14), 
                      width: 25,
                      height: 25,
                      borderRadius: 12.5,
                      backgroundColor: item.color + "AA", // semi-transparent stamp
                      borderColor: "#FAFAFA",
                    }}
                  />
                ))}
              </View>
            );
          }}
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
}); -->
