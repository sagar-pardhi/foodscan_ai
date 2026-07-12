import { useEffect } from "react";
import { Text, View } from "react-native";

import { authService } from "@/services/auth.service";

export default function Home() {
  useEffect(() => {
    authService.getSession().then(console.log);
  }, []);

  return (
    <View className="flex-1 justify-center items-center">
      <Text>FoodScan AI</Text>
    </View>
  );
}
