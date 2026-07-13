import { signUp } from "@/services/supabase/auth";

export async function register(data: any) {
  return signUp({
    email: data.email,
    password: data.password,
    fullName: data.fullName,
  });
}
