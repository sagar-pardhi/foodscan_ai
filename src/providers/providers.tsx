import { ReactNode } from "react";

import { NAV_THEME } from "@/lib/theme";
import { ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { AuthProvider } from "./auth-provider";
import { QueryProvider } from "./query-provider";

type Props = {
  children: ReactNode;
};

export function Providers({ children }: Props) {
  const { colorScheme } = useColorScheme();

  return (
    <ThemeProvider value={NAV_THEME[colorScheme || "light"]}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <QueryProvider>
        <AuthProvider>{children}</AuthProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
