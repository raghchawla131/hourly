import { useEffect } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function OnboardingWrapper({ children }) {
  const router = useRouter();

  useEffect(() => {
    const checkOnboarding = async () => {
      const done = await AsyncStorage.getItem("hasOnboarded");
      if (done) {
        // User has already onboarded → skip onboarding
        router.replace("(tabs)/Home");
      }
    };

    checkOnboarding();
  }, []);

  return children; // render your onboarding component normally
}
