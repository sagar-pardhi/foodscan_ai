import { AuthLayout } from "@/components/layout/auth-layout";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginScreen() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
