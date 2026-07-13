import { authService } from "@/services/auth.service";
import { LoginFormData } from "../types/auth.types";

export async function login(data: LoginFormData) {
  return authService.signIn(data);
}
