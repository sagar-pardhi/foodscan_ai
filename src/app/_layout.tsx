import { Stack } from "expo-router";

import { Providers } from "@/providers/providers";
import "../../global.css";

export default function RootLayout() {
  return (
    <Providers>
      <Stack />
    </Providers>
  );
}
