import { Link } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";

import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useLogin } from "../hooks/use-login";
import { LoginFormValues, loginSchema } from "../schemas/login.schema";

export function LoginForm() {
  const [serverError, setServerError] = useState("");

  const login = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: standardSchemaResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    setServerError("");

    login.mutate(values, {
      onError(error: any) {
        setServerError(error.message);
      },
    });
  };

  return (
    <View className="flex-1 justify-center px-6">
      <Text className="text-4xl font-bold">🥗 FoodScan AI</Text>
      {/* <Text className="text-2xl font-bold">
        Know what's really in your food.
      </Text> */}
      <Text className="text-4xl font-bold">Welcome Back</Text>

      <Text className="mt-2 text-muted-foreground">Sign in to continue</Text>

      <KeyboardAvoidingView behavior={"padding"} keyboardVerticalOffset={0}>
        <View className="gap-5 mt-10">
          <View className="gap-2">
            <Label>Email</Label>

            <Controller
              control={control}
              name="email"
              render={({ field }) => (
                <Input
                  placeholder="john@example.com"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoComplete="email"
                  editable={!login.isPending}
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={field.onChange}
                />
              )}
            />

            {errors.email && (
              <Text className="text-sm text-destructive">
                {errors.email.message}
              </Text>
            )}
          </View>

          <View className="gap-2">
            <Label>Password</Label>

            <Controller
              control={control}
              name="password"
              render={({ field }) => (
                <Input
                  placeholder="••••••••"
                  secureTextEntry
                  autoComplete="password"
                  editable={!login.isPending}
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={field.onChange}
                />
              )}
            />

            {errors.password && (
              <Text className="text-sm text-destructive">
                {errors.password.message}
              </Text>
            )}
          </View>

          {serverError.length > 0 && (
            <Text className="text-destructive">{serverError}</Text>
          )}

          <Button disabled={login.isPending} onPress={handleSubmit(onSubmit)}>
            <Text>{login.isPending ? "Signing In..." : "Sign In"}</Text>
          </Button>

          <View className="flex-row gap-1 justify-center">
            <Text>Don't have an account?</Text>

            <Link href="/(auth)/register">
              <Text className="font-semibold text-primary">Sign Up</Text>
            </Link>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
