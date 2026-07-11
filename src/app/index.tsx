import { Text, View } from "react-native";

import { supabase } from "@/lib/supabase";

export default function Home() {
  console.log(supabase);

  return (
    <View className="flex-1 items-center justify-center">
      <Text>FoodScan AI</Text>
    </View>
  );
}
