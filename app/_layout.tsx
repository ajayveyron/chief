import { Stack } from "expo-router";
import { useEffect } from "react";
import LinkRunner from "linkrunner-sdk";

export default function RootLayout() {
  useEffect(() => {
    // Initialize LinkRunner SDK when the app starts
    const initSDK = async () => {
      try {
        await LinkRunner.init({
          apiKey: "lr_535f98abb57c5c70e88f2700e54771818be9d36aaabdb38f0a81903e065f3f31",
          debug: __DEV__, // Enable debug mode in development
        });
        console.log("LinkRunner SDK initialized");
      } catch (error) {
        console.error("Failed to initialize LinkRunner SDK:", error);
      }
    };

    initSDK();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}