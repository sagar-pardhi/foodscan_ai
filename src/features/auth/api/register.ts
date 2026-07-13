import { authService } from "@/services/auth.service";
import { RegisterFormData } from "../types/auth.types";

export async function register(data: RegisterFormData) {
  return authService.signUp({
    email: data.email,
    password: data.password,
    fullName: data.fullName,
  });
}
