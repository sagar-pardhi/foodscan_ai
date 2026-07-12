import { ReactNode } from "react";

import { AuthProvider } from "./auth-provider";

type Props = {
  children: ReactNode;
};

export function Providers({ children }: Props) {
  return <AuthProvider>{children}</AuthProvider>;
}
