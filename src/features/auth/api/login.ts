import { signIn } from "@/services/supabase/auth";

import type { LoginFormValues } from "../schemas/login.schema";

export async function login(input: LoginFormValues) {
  return signIn(input);
}
