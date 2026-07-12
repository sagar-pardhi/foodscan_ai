import { Stack } from "expo-router";

import { Providers } from "@/providers/providers";
import { StatusBar } from "expo-status-bar";
import "../../../global.css";

export default function RootLayout() {
  return (
    <Providers>
      <StatusBar style="auto" />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
        }}
      />
    </Providers>
  );
}
