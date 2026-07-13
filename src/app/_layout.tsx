import { Stack } from "expo-router";

import { Providers } from "@/providers/providers";
import { PortalHost } from "@rn-primitives/portal";
import "../../global.css";

export default function RootLayout() {
  return (
    <Providers>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
        }}
      />

      <PortalHost />
    </Providers>
  );
}
