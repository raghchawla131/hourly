import {
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Text,
  View,
  Image,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import StepWrapper from "./components/StepWrapper";
import StepInput from "./components/StepInput";
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
} from "react-native-reanimated";
import OnboardingWrapper from "./components/OnboardingWrapper"

export default function Onboarding() {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const totalSteps = 4;

  const [currency, setCurrency] = useState("INR");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));

  const saveData = async () => {
    const userData = {
      currency,
      monthlyIncome: Number(monthlyIncome),
      hoursPerDay: Number(hoursPerDay),
      daysPerWeek: Number(daysPerWeek),
    };
    await AsyncStorage.setItem("userData", JSON.stringify(userData));
    await AsyncStorage.setItem("hasOnboarded", "true");
    router.replace("(tabs)/Home");
  };

  const currencyOptions = [
    { code: "INR", symbol: "₹" },
    { code: "USD", symbol: "$" },
    { code: "EUR", symbol: "€" },
    { code: "GBP", symbol: "£" },
  ];

  const getStepContent = () => {
    switch (step) {
      case 1:
        return {
          type: "currency",
        };

      case 2:
        return {
          label: "Monthly Income",
          value: monthlyIncome,
          onChange: setMonthlyIncome,
          placeholder: "e.g. 90000",
        };

      case 3:
        return {
          label: "Work Hours per Day",
          value: hoursPerDay,
          onChange: setHoursPerDay,
          placeholder: "e.g. 8",
        };

      case 4:
        return {
          label: "Work Days per Week",
          value: daysPerWeek,
          onChange: setDaysPerWeek,
          placeholder: "e.g. 5",
        };

      default:
        return {};
    }
  };

  const stepContent = getStepContent();
  const isFilled = step === 1 ? true : stepContent.value?.trim().length > 0;

  const fade = useSharedValue(0);

  useEffect(() => {
    fade.value = withTiming(isFilled ? 1 : 0, { duration: 250 });
  }, [isFilled]);

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: fade.value,
  }));

  return (
    <>
    <OnboardingWrapper>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* STEP 0 SPLASH */}
      {step === 0 && (
        <View style={styles.splashContainer}>
          <View style={styles.imageWrapper}>
            <Image
              style={styles.splashImage}
              source={require("../assets/images/onBoarding.jpeg")}
            />
          </View>

          <View style={styles.contentWrapper}>
            <Text style={styles.splashTitle}>Welcome to Hourly</Text>

            <TouchableOpacity style={styles.splashButton} onPress={nextStep}>
              <Text style={styles.buttonText}>Get Started</Text>
            </TouchableOpacity>

            <Text style={styles.splashSubtitle}>
              Track the true cost of everything in hours you work
            </Text>
          </View>
        </View>
      )}

      {/* STEPS 1 → 3 */}
      {step > 0 && (
        <SafeAreaView style={styles.container}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
          >
            <StepWrapper
              step={step}
              totalSteps={totalSteps}
              onBack={prevStep}
              onNext={step === totalSteps ? saveData : nextStep}
              showNext={isFilled}
            />

            {stepContent.type === "currency" ? (
              <View style={{ marginTop: 40 }}>
                <Text
                  style={{
                    color: "#FAFAFA",
                    fontSize: 22,
                    fontWeight: "700",
                    marginBottom: 20,
                  }}
                >
                  Select your currency
                </Text>

                {currencyOptions.map((c) => (
                  <TouchableOpacity
                    key={c.code}
                    onPress={() => setCurrency(c.code)}
                    style={{
                      padding: 15,
                      borderRadius: 12,
                      backgroundColor:
                        currency === c.code ? "#00FF85" : "#2A2A2A",
                      marginBottom: 12,
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        color: currency === c.code ? "#1A1A1A" : "#FAFAFA",
                        fontSize: 18,
                        fontWeight: "600",
                      }}
                    >
                      {c.code}
                    </Text>

                    <Text
                      style={{
                        color: currency === c.code ? "#1A1A1A" : "#FAFAFA",
                        fontSize: 20,
                        fontWeight: "700",
                      }}
                    >
                      {c.symbol}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <StepInput {...stepContent} />
            )}

            <View style={{ marginTop: "auto" }}>
              <Animated.View style={[fadeStyle]}>
                <TouchableOpacity
                  style={[
                    styles.nextButton,
                    !isFilled && { pointerEvents: "none" },
                  ]}
                  onPress={step === totalSteps ? saveData : nextStep}
                >
                  <Text style={styles.nextButtonText}>
                    {step === totalSteps ? "Finish Setup" : "Next"}
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      )}
      </OnboardingWrapper>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#1A1A1A",
  },

  /* Step 0 styles */
  splashContainer: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#1A1A1A",
  },
  imageWrapper: {
    width: "100%",
    height: 500,
    borderRadius: 40,
    overflow: "hidden",
    marginBottom: 10,
  },
  splashImage: {
    width: "100%",
    height: "100%",
  },
  contentWrapper: {
    padding: 20,
  },
  splashTitle: {
    fontSize: 36,
    color: "#FAFAFA",
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  splashSubtitle: {
    fontSize: 18,
    color: "#888888",
    textAlign: "center",
  },
  splashButton: {
    backgroundColor: "#00FF85",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
    marginTop: "auto",
  },
  buttonText: {
    color: "#1A1A1A",
    fontSize: 18,
    fontWeight: "800",
  },

  /* Steps 1-3 */
  nextButton: {
    backgroundColor: "#00FF85",
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: "center",
  },
  nextButtonText: {
    color: "#1A1A1A",
    fontSize: 18,
    fontWeight: "800",
  },
});
